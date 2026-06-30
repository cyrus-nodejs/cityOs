

docker compose up -d

sleep 15

npm run prisma:migrate --workspace=apps/api

npm run prisma:seed --workspace=apps/api

echo ""
echo "=================================="
echo " CityOS Demo Ready"
echo "=================================="
echo ""
echo "Frontend:"
echo "http://localhost:3000"
echo ""
echo "Swagger:"
echo "http://localhost:4000/api"
echo ""
echo "API:"
echo "http://localhost:4000/v1"
echo ""