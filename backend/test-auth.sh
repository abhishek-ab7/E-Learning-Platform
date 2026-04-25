echo "Test 1: Register student"
curl -s -X POST "http://localhost:3001/api/auth/register?role=student" -H "Content-Type: application/json" -d '{"name":"Alice Student","email":"alice@test.com","password":"Password123"}' | jq
echo "\nTest 2: Register same email again"
curl -s -X POST "http://localhost:3001/api/auth/register?role=student" -H "Content-Type: application/json" -d '{"name":"Alice Student","email":"alice@test.com","password":"Password123"}' | jq
echo "\nTest 3: Register instructor"
curl -s -X POST "http://localhost:3001/api/auth/register?role=instructor" -H "Content-Type: application/json" -d '{"name":"Bob Instructor","email":"bob@test.com","password":"Password123","bio":"Experienced developer with 10 years in React and Node.js","expertise":"React, Node.js"}' | jq
echo "\nTest 4: Login student"
curl -s -X POST "http://localhost:3001/api/auth/login" -H "Content-Type: application/json" -d '{"email":"alice@test.com","password":"Password123","role":"student"}' | jq
echo "\nTest 5: Login wrong password"
curl -s -X POST "http://localhost:3001/api/auth/login" -H "Content-Type: application/json" -d '{"email":"alice@test.com","password":"WrongPass","role":"student"}' | jq
