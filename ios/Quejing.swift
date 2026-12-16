import SwiftUI
import UIKit
import RealityKit
import ARKit
import AVFoundation
import simd

@main
struct QuejingApp: App {
    var body: some Scene {
        WindowGroup { CameraHost().ignoresSafeArea() }
    }
}
struct CameraHost: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> PlacementController { PlacementController() }
    func updateUIViewController(_ controller: PlacementController, context: Context) {}
}

// A raycast alone tests only the centre. Also require support under the four
// feet (or the underside of the countertop machine) in plane-local XZ.
enum Footprint {
    static func fits(_ transform: simd_float4x4, on plane: ARPlaneAnchor, tabletop: Bool) -> Bool {
        let boundary = plane.geometry.boundaryVertices
        guard boundary.count >= 3 else { return false }
        let local = simd_inverse(plane.transform) * transform
        let reach: Float = tabletop ? 0.444 : 0.367
        for x in [-reach, reach] {
            for z in [-reach, reach] {
                let p = local * SIMD4<Float>(x, 0, z, 1)
                var inside = false
                var j = boundary.count - 1
                for i in 0..<boundary.count {
                    let a = boundary[i], b = boundary[j]
                    if (a.z > p.z) != (b.z > p.z),
                       p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x {
                        inside.toggle()
                    }
                    j = i
                }
                if !inside { return false }
            }
        }
        return true
    }
}

final class PlacementController: UIViewController, ARSessionDelegate {
    private let ar = ARView(frame: .zero, cameraMode: .ar, automaticallyConfigureSession: false)
    private var session: TileSession?
    private let actions = UIStackView()
    private let selection = UISegmentedControl(items:["单张","四张"])
    private let mode = UISegmentedControl(items: ["落地款", "桌面款"])
    private let message = UILabel()
    private let confirm = UIButton(type: .system)
    private let rotate = UIButton(type: .system)
    private let lift = UIButton(type: .system)
    private var green = false
    private var changing = false
    private let origin = AnchorEntity(world: SIMD3<Float>.zero)
    private let preview = Entity()
    private var table: Entity?
    private var fixed: AnchorEntity?
    private var worldAnchor: ARAnchor?
    private var angle: Float = 0
    private var lastPlane: UUID?
    private var stablePoint: SIMD3<Float>?
    private var since: TimeInterval = 0
    private var timer: Timer?
    private var tracking = false
    private var interrupted = false
    private var prepared = false
    private var locked: Bool { worldAnchor != nil }
    private var tabletop: Bool { mode.selectedSegmentIndex == 1 }
    private var diceTimer: Timer?

    override func viewDidLoad() {
        super.viewDidLoad()
        ar.frame = view.bounds
        ar.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(ar)
        ar.isMultipleTouchEnabled = true
        ar.isUserInteractionEnabled = true
        actions.spacing = 6
        actions.isHidden = true
        selection.backgroundColor = UIColor.white.withAlphaComponent(0.86)
        selection.selectedSegmentIndex = 0
        selection.addTarget(self,action:#selector(selectCount),for:.valueChanged)
        actions.distribution = .fill
        actions.addArrangedSubview(selection)
        for (i,title) in ["翻牌","摆到面前","出牌"].enumerated() {
            let b = UIButton(type:.system)
            b.configuration = .filled()
            b.configuration?.cornerStyle = .capsule
            b.configuration?.contentInsets = NSDirectionalEdgeInsets(top:4,leading:5,bottom:4,trailing:5)
            b.heightAnchor.constraint(equalToConstant:44).isActive = true
            b.tag = i
            b.setTitle(title,for:.normal)
            b.addTarget(self,action:#selector(handleAction(_:)),for:.touchUpInside)
            actions.addArrangedSubview(b)
        }
        mode.selectedSegmentIndex = 0
        mode.backgroundColor = UIColor.white.withAlphaComponent(0.85)
        mode.addTarget(self, action: #selector(loadMachine), for: .valueChanged)
        message.font = .systemFont(ofSize: 15, weight: .medium)
        message.numberOfLines = 3
        message.textAlignment = .center
        message.textColor = .white
        message.backgroundColor = UIColor.black.withAlphaComponent(0.64)
        message.layer.cornerRadius = 15
        message.clipsToBounds = true
        for button in [confirm, rotate, lift] {
            button.configuration = .filled()
            button.configuration?.cornerStyle = .capsule
            button.heightAnchor.constraint(equalToConstant: 48).isActive = true
        }
        confirm.setTitle("确认放置", for: .normal)
        rotate.setTitle("旋转 15°", for: .normal)
        confirm.addTarget(self, action: #selector(placeOrReset), for: .touchUpInside)
        rotate.addTarget(self, action: #selector(turnOrRoll), for: .touchUpInside)
        lift.setTitle("洗牌升牌",for:.normal)
        lift.isHidden = true
        lift.addTarget(self, action:#selector(changeSet), for:.touchUpInside)
        let buttons = UIStackView(arrangedSubviews: [rotate,lift,confirm])
        buttons.distribution = .fillEqually
        buttons.spacing = 10
        let top = UIStackView(arrangedSubviews: [mode,message,actions])
        top.axis = .vertical
        top.spacing = 6
        for item in [top,buttons] {
            item.translatesAutoresizingMaskIntoConstraints = false
            view.addSubview(item)
            item.centerXAnchor.constraint(equalTo: view.centerXAnchor).isActive = true
        }
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            top.topAnchor.constraint(equalTo:safe.topAnchor, constant:6),
            top.widthAnchor.constraint(lessThanOrEqualTo:safe.widthAnchor, constant:-22),
            top.widthAnchor.constraint(equalTo:buttons.widthAnchor),
            buttons.bottomAnchor.constraint(equalTo:safe.bottomAnchor, constant:-8),
            message.heightAnchor.constraint(greaterThanOrEqualToConstant:49)
        ])
        let ideal = buttons.widthAnchor.constraint(equalToConstant:346)
        ideal.priority = .defaultHigh
        ideal.isActive = true
        for i in 0..<4 {
            let horizontal = i % 2 == 0
            let bar = ModelEntity(mesh: .generateBox(size: SIMD3<Float>(horizontal ? 0.964 : 0.007, 0.004, horizontal ? 0.007 : 0.964)),
                                  materials:[UnlitMaterial(color: .systemMint)])
            let d: Float = i < 2 ? 0.482 : -0.482
            bar.position = SIMD3<Float>(horizontal ? 0 : d, 0.002, horizontal ? d : 0)
            preview.addChild(bar)
        }
        preview.isEnabled = false
        origin.addChild(preview)
        ar.scene.addAnchor(origin)
        ar.session.delegate = self
        ar.session.delegateQueue = .main
        confirm.isEnabled = false
        rotate.isEnabled = false
        guard ARWorldTrackingConfiguration.isSupported else {
            message.text = "此设备不支持世界追踪，请使用支持 ARKit 的 iPhone"
            return
        }
        AVCaptureDevice.requestAccess(for: .video) { [weak self] ok in
            DispatchQueue.main.async {
                guard let self = self else { return }
                guard ok else { self.message.text = "请在系统设置中允许雀境访问相机"; return }
                self.loadMachine()
                self.runSession()
            }
        }
    }

    private func runSession() {
        let config = ARWorldTrackingConfiguration()
        config.worldAlignment = .gravity
        config.planeDetection = [.horizontal]
        config.environmentTexturing = .automatic
        if ARWorldTrackingConfiguration.supportsFrameSemantics(.personSegmentationWithDepth) {
            config.frameSemantics.insert(.personSegmentationWithDepth)
        }
        var depthModes = config.frameSemantics
        depthModes.insert(.sceneDepth)
        if ARWorldTrackingConfiguration.supportsFrameSemantics(depthModes) { config.frameSemantics = depthModes }
        if ARWorldTrackingConfiguration.supportsSceneReconstruction(.mesh) {
            config.sceneReconstruction = .mesh
            ar.environment.sceneUnderstanding.options.insert(.occlusion)
        }
        ar.session.run(config)
        timer?.invalidate()
        timer = Timer.scheduledTimer(withTimeInterval: 1.0/30, repeats: true) { [weak self] _ in
            self?.refresh()
        }
    }

    @objc private func loadMachine() {
        guard !locked else { return }
        invalidateCandidate()
        prepared = false
        table?.removeFromParent()
        table = nil
        do {
            let name = tabletop ? "Tabletop" : "Floor"
            guard let url = Bundle.main.url(forResource:name,withExtension:"usdz") else {
                message.text = "模型未打包，请检查资源"; return
            }
            let loaded = try Entity.load(contentsOf:url)
            preview.addChild(loaded)
            table = loaded
            prepared = true
            rotate.isEnabled = true
            message.text = "缓慢移动手机，扫描水平面"
        } catch { message.text = "模型加载失败 · " + error.localizedDescription }
    }

    private func invalidateCandidate() {
        lastPlane = nil
        stablePoint = nil
        confirm.isEnabled = false
        preview.isEnabled = false
    }

    private func candidate(_ frame: ARFrame) -> (ARPlaneAnchor,simd_float4x4)? {
        let centre = CGPoint(x:ar.bounds.midX,y:ar.bounds.midY)
        guard let hit = ar.raycast(from:centre,allowing:.existingPlaneGeometry,alignment:.horizontal).first,
              let plane = hit.anchor as? ARPlaneAnchor, plane.alignment == .horizontal else { return nil }
        let eye = frame.camera.transform.columns.3
        let target = hit.worldTransform.columns.3
        let yaw = atan2(eye.x-target.x,eye.z-target.z) + angle
        var transform = simd_float4x4(simd_quatf(angle:yaw,axis:[0,1,0]))
        transform.columns.3 = target
        return (plane,transform)
    }

    private func refresh() {
        guard prepared, !interrupted, let frame = ar.session.currentFrame else { return }
        if case .normal = frame.camera.trackingState { tracking = true } else { tracking = false }
        // Once confirmed, never raycast or copy the camera pose into the model.
        if locked {
            let found = frame.anchors.contains { $0.identifier == worldAnchor?.identifier }
            let ready = tracking && found && fixed?.isAnchored == true
            fixed?.isEnabled = tracking && found
            rotate.isEnabled = ready && !changing
            lift.isEnabled = ready && !changing && diceTimer?.isValid != true
            if ready && !changing {
                session?.tick(frame,view:ar)
                message.text = session?.label ?? "牌面载入失败，请重新放置"
            } else {
                session?.pause()
                message.text = changing ? "正在洗牌升牌" : "正在恢复定位，请对准刚才的环境"
            }
            return
        }
        guard tracking, let (plane, pose) = candidate(frame) else {
            invalidateCandidate()
            message.text = "缓慢移动手机，扫描地面或桌面"
            return
        }
        let p = pose.columns.3
        let centre = SIMD3<Float>(p.x,p.y,p.z)
        if lastPlane != plane.identifier || simd_distance(centre,stablePoint ?? centre) > 0.035 {
            lastPlane = plane.identifier
            stablePoint = centre
            since = frame.timestamp
        }
        preview.isEnabled = true
        preview.setTransformMatrix(pose, relativeTo:nil)
        let fits = Footprint.fits(pose,on:plane,tabletop:tabletop)
        confirm.isEnabled = fits && frame.timestamp-since > 0.32
        let surface: String
        switch plane.classification {
        case .table: surface = "桌面"
        case .floor: surface = "地面"
        default: surface = "水平面"
        }
        message.text = fits ? surface + " · 对准位置，保持稳定后确认" : "支撑范围不足，请多扫描四周或调整位置"
    }

    @objc private func placeOrReset() {
        if let old = worldAnchor {
            endPlay()
            diceTimer?.invalidate()
            table?.removeFromParent()
            if let entity = fixed { ar.scene.removeAnchor(entity) }
            ar.session.remove(anchor:old)
            worldAnchor = nil
            fixed = nil
            mode.isHidden = false
            lift.isHidden = true
            green = false
            confirm.setTitle("确认放置",for:.normal)
            rotate.setTitle("旋转 15°",for:.normal)
            loadMachine()
            return
        }
        guard let frame = ar.session.currentFrame, case .normal = frame.camera.trackingState,
              let (plane,pose) = candidate(frame), plane.identifier == lastPlane,
              let last = stablePoint, let table = table,
              simd_distance(last,SIMD3<Float>(pose.columns.3.x,pose.columns.3.y,pose.columns.3.z)) <= 0.035,
              Footprint.fits(pose,on:plane,tabletop:tabletop) else { invalidateCandidate(); return }
        let anchor = ARAnchor(name:"QuejingTable",transform:pose)
        let entity = AnchorEntity(anchor:anchor)
        table.removeFromParent()
        entity.addChild(table)
        preview.isEnabled = false
        ar.session.add(anchor:anchor)
        ar.scene.addAnchor(entity)
        worldAnchor = anchor
        fixed = entity
        beginPlay(seated:true)
        mode.isHidden = true
        lift.isHidden = false
        confirm.setTitle("重新放置",for:.normal)
        rotate.setTitle("摇骰子",for:.normal)
    }

    private func beginPlay(seated:Bool = false) {
        guard let fixed = fixed, let table = table else { return }
        session = TileSession(anchor:fixed,model:table,height:tabletop ? 0.151 : 0.747,green:green,seated:seated)
        selection.selectedSegmentIndex = 0
        actions.isHidden = session == nil
        session?.onFailure = { [weak self] message in self?.message.text = message }
    }
    private func endPlay() {
        session?.pause()
        session?.root.removeFromParent()
        session = nil
        actions.isHidden = true
    }
    @objc private func selectCount() {
        let four = selection.selectedSegmentIndex == 1
        if session?.command(four ? "four" : "one") != true { selection.selectedSegmentIndex = four ? 0 : 1 }
    }
    @objc private func handleAction(_ sender: UIButton) {
        _ = session?.command(["flip","stand","out"][sender.tag])
    }
    private func dispatch(_ touches:Set<UITouch>, _ phase:Int) {
        for t in touches where t.view === ar || t.view?.isDescendant(of: ar) == true {
            session?.touch(t.location(in:ar),id:"touch"+String(ObjectIdentifier(t).hashValue),phase:phase,view:ar)
        }
    }
    override func touchesBegan(_ touches:Set<UITouch>,with event:UIEvent?) { dispatch(touches,0) }
    override func touchesMoved(_ touches:Set<UITouch>,with event:UIEvent?) { dispatch(touches,1) }
    override func touchesEnded(_ touches:Set<UITouch>,with event:UIEvent?) { dispatch(touches,2) }
    override func touchesCancelled(_ touches:Set<UITouch>,with event:UIEvent?) { dispatch(touches,3) }

    // Swap only the machine's contents. The one world anchor stays in place.
    @objc private func changeSet() {
        guard !changing, let fixed = fixed, let old = table, diceTimer?.isValid != true else { return }
        let file = (tabletop ? "Tabletop" : "Floor") + (green ? "Blue" : "Green")
        guard let url = Bundle.main.url(forResource:file, withExtension:"usdz"),
              let fresh = try? Entity.load(contentsOf:url) else { return }
        changing = true
        endPlay()
        confirm.isEnabled = false
        lift.isEnabled = false
        rotate.isEnabled = false
        let oldParts = (0..<4).flatMap { i in
            ["Wall","FullWall","Slot"].compactMap { old.findEntity(named:$0 + String(i)) }
        }
        let newParts = (0..<4).flatMap { i in
            ["FullWall","Slot"].compactMap { fresh.findEntity(named:$0 + String(i)) }
        }
        let disc = ["Console","Die0","Die1"].compactMap { old.findEntity(named:$0) }
        let hands = (0..<4).compactMap { old.findEntity(named:"Hand" + String($0)) }
        let oldY = oldParts.map { $0.position.y }
        let newY = newParts.map { $0.position.y }
        let discY = disc.map { $0.position.y }
        let began = CACurrentMediaTime()
        var swapped = false
        Timer.scheduledTimer(withTimeInterval:1/60, repeats:true) { [weak self] clock in
            guard let self = self else { clock.invalidate(); return }
            func ease(_ t:Float) -> Float {
                let x = min(1,max(0,t))
                return x*x*(3-2*x)
            }
            let t = Float(CACurrentMediaTime()-began)
            if t < 1.6 {
                let h = 0.06 * (ease(t / 0.4) - ease((t-1.1) / 0.5))
                for (i,part) in disc.enumerated() { part.position.y = discY[i]+h }
                for (i,part) in oldParts.enumerated() { part.position.y = oldY[i]-0.06*ease((t-0.32)/0.83) }
                for hand in hands { hand.scale = SIMD3<Float>(repeating:max(0.001,1-ease((t-0.3)/0.86))) }
            } else {
                for (i,part) in newParts.enumerated() {
                    part.position.y = newY[i]-0.06*(1-ease((t-1.7)/0.98))
                }
                if !swapped {
                    old.removeFromParent()
                    fixed.addChild(fresh)
                    self.table = fresh
                    self.green.toggle()
                    swapped = true
                }
            }
            if t >= 2.75 {
                self.changing = false
                self.beginPlay()
                self.confirm.isEnabled = true
                clock.invalidate()
            }
        }
    }

    @objc private func turnOrRoll() {
        guard locked else { angle += .pi/12; invalidateCandidate(); return }
        guard diceTimer?.isValid != true, let table = table else { return }
        let dice = [table.findEntity(named:"Die0"),table.findEntity(named:"Die1")].compactMap{$0}
        let turns = (0..<2).map { _ in Int.random(in:0...5) }
        let start = CACurrentMediaTime()
        diceTimer = Timer.scheduledTimer(withTimeInterval:1/60, repeats:true) { timer in
            let progress = min(1, Float(CACurrentMediaTime()-start))
            for (i,die) in dice.enumerated() {
                let spin = (1-progress)*(1-progress)*Float.pi*6
                let face = turns[i]
                let x = [Float.pi * -0.5, 0, 0, 0, .pi, .pi/2][face]
                let z = [Float(0),0,.pi/2,-.pi/2,0,0][face]
                die.orientation = simd_quatf(angle:x+spin,axis:[1,0,0]) * simd_quatf(angle:z,axis:[0,0,1])
            }
            if progress >= 1 { timer.invalidate() }
        }
    }
    func sessionWasInterrupted(_ session: ARSession) {
        self.session?.pause()
        interrupted = true
        preview.isEnabled = false
        fixed?.isEnabled = false
        message.text = "追踪已暂停"
    }
    func sessionShouldAttemptRelocalization(_ session: ARSession) -> Bool { true }
    func sessionInterruptionEnded(_ session: ARSession) {
        interrupted = false
        message.text = "请对准之前扫描过的位置"
    }
    func session(_ session: ARSession, didFailWithError error: Error) {
        self.session?.pause()
        message.text = error.localizedDescription
        timer?.invalidate()
        fixed?.isEnabled = false
        confirm.isEnabled = false
    }
    deinit {
        timer?.invalidate()
        diceTimer?.invalidate()
        ar.session.pause()
    }
}

