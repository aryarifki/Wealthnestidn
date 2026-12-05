#!/bin/bash
cd ~/workspace/wealthnest-tools/video
npx remotion render src/index.ts Short4 ~/workspace/user/files/video-04-bren-v2.mp4 > ~/workspace/wealthnest-tools/video/render-v2.log 2>&1
echo "render exit=$?"
ls -la ~/workspace/user/files/video-04-bren-v2.mp4
