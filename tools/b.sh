cd "$(dirname "$0")/../build" && npx esbuild ../src/main.js --bundle --minify --outfile=../web/game.js --alias:three=./node_modules/three --log-level=warning
npx esbuild ../src/deck.js --bundle --minify --outfile=../web/deck.js --log-level=warning
npx esbuild ../src/bake.js --minify --outfile=../web/bake.js --log-level=warning
