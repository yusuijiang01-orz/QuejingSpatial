import UIKit
import RealityKit
import ARKit
import Vision
import JavaScriptCore
import simd

// All JS and scene mutations run on the main thread. Vision keeps at most one image in flight.
@MainActor final class TileSession {
    let root = Entity()
    private let engine: JSContext
    private var tiles = [Entity]()
    private let vision = DispatchQueue(label: "org.lovenom.maji.vision", qos: .userInitiated)
    private let softImpact = UIImpactFeedbackGenerator(style: .soft)
    private let lightImpact = UIImpactFeedbackGenerator(style: .light)
    private let mediumImpact = UIImpactFeedbackGenerator(style: .medium)
    private let rigidImpact = UIImpactFeedbackGenerator(style: .rigid)
    private var lastHapticTime = -Double.infinity
    private var busy = false
    private var lastFrame = -Double.infinity
    private var lastTick = CACurrentMediaTime()
    private var generation = 0
    private var active = false
    private var lastState = [[NSNumber]]()
    var label = "对准麻将捏合 · 双手可分别抓牌"
    var onFailure: ((String) -> Void)?
    @discardableResult
    private func run(_ name: String, _ args: [Any] = []) -> JSValue? {
        engine.objectForKeyedSubscript(name)?.call(withArguments: args)
    }

    private func prepareHaptics() {
        softImpact.prepare()
        lightImpact.prepare()
        mediumImpact.prepare()
        rigidImpact.prepare()
    }

    // The shared physics engine already emits grab / hit / drop events with
    // normalized impact strength. Translate those events into native Taptic
    // feedback without adding a second, competing interaction model.
    private func emitHaptic(_ rawEvent: Any?, at time: Double) {
        let event: [String: Any]
        if let dictionary = rawEvent as? [String: Any] {
            event = dictionary
        } else if let dictionary = rawEvent as? NSDictionary,
                  let bridged = dictionary as? [String: Any] {
            event = bridged
        } else {
            return
        }
        guard let kind = event["kind"] as? String else { return }
        let value = (event["intensity"] as? NSNumber)?.doubleValue ?? 0.5
        let intensity = CGFloat(min(1, max(0.12, value)))
        let interval = kind == "hit" ? 0.065 : 0.08
        guard time - lastHapticTime >= interval else { return }

        let generator: UIImpactFeedbackGenerator
        switch kind {
        case "grab":
            generator = softImpact
        case "hit":
            generator = intensity < 0.30 ? lightImpact : (intensity < 0.70 ? mediumImpact : rigidImpact)
        case "drop":
            generator = intensity < 0.65 ? mediumImpact : rigidImpact
        default:
            return
        }
        generator.impactOccurred(intensity: intensity)
        generator.prepare()
        lastHapticTime = time
    }

    init?(anchor: AnchorEntity, model: Entity, height: Float, green: Bool, seated: Bool) {
        guard let context = JSContext(),
              let url = Bundle.main.url(forResource:"engine",withExtension:"js"),
              let script = try? String(contentsOf:url,encoding:.utf8),
              let art = Bundle.main.url(forResource:"FaceInk",withExtension:"png"),
              let sheet = UIImage(contentsOfFile:art.path)?.cgImage else { return nil }
        engine = context
        context.evaluateScript(script)
        context.objectForKeyedSubscript("deal")?.call(withArguments:[seated])
        guard context.exception == nil, let state = run("frame",[0,0])?.toDictionary(),
              let rows = state["tiles"] as? [[NSNumber]], rows.count == 144 else { return nil }
        context.exceptionHandler = { [weak self] _, e in self?.onFailure?(e?.toString() ?? "牌桌运行异常") }
        let white = SimpleMaterial(color:UIColor(red:1,green:0.98,blue:0.92,alpha:1),roughness:0.27,isMetallic:false)
        let tint = green ? UIColor(red:0.05,green:0.48,blue:0.35,alpha:1) : UIColor(red:0.14,green:0.36,blue:0.77,alpha:1)
        let back = SimpleMaterial(color:tint,roughness:0.31,isMetallic:false)
        let frontMesh = MeshResource.generateBox(size:[0.033,0.045,0.016],cornerRadius:0.0023)
        let rearMesh = MeshResource.generateBox(size:[0.03296,0.04496,0.0076],cornerRadius:0.0016)
        let printMesh = MeshResource.generatePlane(width:0.029,height:0.0405)
        var templates = [Int:Entity]()
        for row in rows {
            let id = row[5].intValue
            if templates[id] == nil {
                let rect = CGRect(x:((id-1)%8)*128,y:((id-1)/8)*192,width:128,height:192)
                guard let image = sheet.cropping(to:rect),
                      let texture = try? TextureResource.generate(from:image,options:.init(semantic:.color)) else { return nil }
                var ink = SimpleMaterial(color:.white,roughness:0.38,isMetallic:false)
                ink.color = .init(tint:.white,texture:.init(texture))
                let body = ModelEntity(mesh:frontMesh,materials:[white])
                let rear = ModelEntity(mesh:rearMesh,materials:[back])
                let print = ModelEntity(mesh:printMesh,materials:[ink])
                body.position.z = 0.003
                rear.position.z = -0.0072
                print.position.z = 0.01107
                let tile = Entity()
                for e in [body,rear,print] { tile.addChild(e) }
                templates[id] = tile
            }
            guard let entity = templates[id]?.clone(recursive:true) else { return nil }
            root.addChild(entity)
            tiles.append(entity)
        }
        for i in 0..<4 {
            for key in ["Wall","FullWall","Hand"] { model.findEntity(named:key + String(i))?.isEnabled = false }
        }
        root.position.y = height
        anchor.addChild(root)
        display(rows)
        prepareHaptics()
    }
    private func display(_ rows: [[NSNumber]]) {
        guard rows.count == tiles.count else { return }
        for (i,b) in rows.enumerated() where b.count >= 5 {
            if !lastState.isEmpty && lastState[i] == b { continue }
            tiles[i].position = [b[0].floatValue,b[1].floatValue,b[2].floatValue]
            let yaw = simd_quatf(angle:b[4].floatValue * .pi/2,axis:[0,1,0])
            tiles[i].orientation = yaw * simd_quatf(angle:b[3].floatValue * .pi/2,axis:[1,0,0])
        }
        lastState = rows
    }
    func pause() {
        if active { generation += 1;run("cancel") }
        active = false
    }
    func command(_ op: String) -> Bool {
        guard active else { return false }
        return run("command",[op])?.toBool() ?? false
    }
    func touch(_ point: CGPoint, id: String, phase: Int, view: ARView) {
        guard active, let ray = view.ray(through:point) else { return }
        let o = root.convert(position:ray.origin,from:nil)
        let d = root.convert(direction:ray.direction,from:nil)
        let r = ["o":[o.x,o.y,o.z],"d":[d.x,d.y,d.z]]
        run("touch",[phase,id,r])
    }
    func tick(_ frame: ARFrame, view: ARView) {
        let time = CACurrentMediaTime()
        active = true
        defer { lastTick = time }
        if let state = run("frame",[min(time-lastTick,0.065),time])?.toDictionary(),
           let rows = state["tiles"] as? [[NSNumber]] {
            display(rows)
            emitHaptic(state["sound"], at: time)
            let held = (state["held"] as? NSNumber)?.intValue ?? 0
            let hands = (state["hands"] as? NSNumber)?.intValue ?? 0
            let info = state["note"] as? String ?? ""
            label = "已固定 · \(hands) 只手 · " + (held > 0 ? "手持 \(held) 张" : (info.isEmpty ? "捏合抓牌" : info))
        }
        guard !busy, frame.timestamp-lastFrame >= 0.046,
              let orientation = view.window?.windowScene?.interfaceOrientation else { return }
        lastFrame = frame.timestamp
        busy = true
        let token = generation
        let size = view.bounds.size
        let display = frame.displayTransform(for:orientation,viewportSize:size)
        let local = simd_inverse(root.transformMatrix(relativeTo:nil)) * frame.camera.transform
        let image = frame.capturedImage, depth = frame.sceneDepth?.depthMap
        let intrinsics = frame.camera.intrinsics
        vision.async { [weak self] in
            let result = JointReader.detect(image,depth:depth,intrinsics:intrinsics,local:local,display:display,size:size)
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.busy = false
                guard token == self.generation, self.active, CACurrentMediaTime()-time < 0.26 else { return }
                self.run("observe",[result.hands,time])
            }
        }
    }
}

private enum JointReader {
    struct Sample {
        var hands = [[String:Any]]()
    }
    static let joints: [VNHumanHandPoseObservation.JointName] = [
        .wrist,.thumbCMC,.thumbMP,.thumbIP,.thumbTip,.indexMCP,.indexPIP,.indexDIP,.indexTip,
        .middleMCP,.middlePIP,.middleDIP,.middleTip,.ringMCP,.ringPIP,.ringDIP,.ringTip,
        .littleMCP,.littlePIP,.littleDIP,.littleTip
    ]
    static func detect(_ image: CVPixelBuffer, depth: CVPixelBuffer?, intrinsics k: simd_float3x3,
                       local: simd_float4x4, display: CGAffineTransform, size: CGSize) -> Sample {
        var result = Sample()
        let request = VNDetectHumanHandPoseRequest()
        request.maximumHandCount = 2
        // Vision and the depth map both use the original sensor axes. Rotate only for screen-space gestures.
        let handler = VNImageRequestHandler(cvPixelBuffer:image,orientation:.up,options:[:])
        do { try handler.perform([request]) } catch { return result }
        let w = Float(CVPixelBufferGetWidth(image)), h = Float(CVPixelBufferGetHeight(image))
        if let map = depth { CVPixelBufferLockBaseAddress(map,.readOnly) }
        defer { if let map = depth { CVPixelBufferUnlockBaseAddress(map,.readOnly) } }
        for hand in request.results ?? [] {
            guard let all = try? hand.recognizedPoints(.all) else { continue }
            var points = [[String:Float]](), rays = [[String:[Float]]]()
            for (i,name) in joints.enumerated() {
                guard let pt = all[name], pt.confidence > ([0,4,5,8,9,17].contains(i) ? 0.22 : 0) else { break }
                let raw = CGPoint(x:pt.location.x,y:1-pt.location.y)
                let screen = raw.applying(display)
                let x = Float(raw.x), y = Float(raw.y)
                let dir = local * SIMD4<Float>((x*w-k[2].x)/k[0].x,-(y*h-k[2].y)/k[1].y,-1,0)
                let o = local.columns.3
                let d = sampleDepth(depth,x,y)
                points.append(["x":Float(screen.x*size.width),"y":Float(screen.y*size.height),"depth":d])
                rays.append(["o":[o.x,o.y,o.z],"d":[dir.x,dir.y,dir.z]])
            }
            if points.count==21 {
                result.hands.append(["p":points,"r":rays,"side":String(describing:hand.chirality)])
            }
        }
        return result
    }
    static func sampleDepth(_ map: CVPixelBuffer?, _ x: Float, _ y: Float) -> Float {
        guard let map = map, CVPixelBufferGetPixelFormatType(map)==kCVPixelFormatType_DepthFloat32,
              let base = CVPixelBufferGetBaseAddress(map) else { return 0 }
        let w = CVPixelBufferGetWidth(map), h = CVPixelBufferGetHeight(map)
        let stride = CVPixelBufferGetBytesPerRow(map)/MemoryLayout<Float>.size
        let data = base.assumingMemoryBound(to:Float.self)
        var values = [Float]()
        for i in -1...1 {
            for j in -1...1 {
                let v = data[min(h-1,max(0,Int(y*Float(h))+i))*stride+min(w-1,max(0,Int(x*Float(w))+j))]
                if v.isFinite && v > 0.08 && v < 3 { values.append(v) }
            }
        }
        guard values.count >= 3 else { return 0 }
        return values.sorted()[values.count/3]
    }
}
