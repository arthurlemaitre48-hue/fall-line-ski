# plain JVM tests of the input logic, no device needed
set -e; cd "$(dirname "$0")"; O=$(mktemp -d); trap 'rm -rf "$O"' EXIT
javac -nowarn -d "$O" ../src/app/fallline/Pad.java PadTest.java 2>&1 | grep -v "Picked up" || true
java -cp "$O" app.fallline.PadTest 2>&1 | grep -v "Picked up"; exit ${PIPESTATUS[0]}
