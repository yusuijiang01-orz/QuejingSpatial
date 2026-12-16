# 第三方组件

以下文件以本地静态资源方式随项目分发。牌面、桌面和界面绘制不依赖图片资源。

| 资源 | 来源 |
| --- | --- |
| vision_bundle.mjs、wasm/ | [@mediapipe/tasks-vision 0.10.22-rc.20250304](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.22-rc.20250304)，MediaPipe，Apache-2.0，见 [LICENSE.txt](LICENSE.txt) |
| hand_landmarker.task | Google MediaPipe [Hand Landmarker float16 v1](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task)，[模型介绍](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) |

hand_landmarker.task SHA-256 校验值为 fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1。
