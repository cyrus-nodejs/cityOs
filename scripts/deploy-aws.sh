

aws s3 mb s3://cityos-hackathon

aws apprunner create-service \
--cli-input-yaml file://apps/aws/apprunner-api.yaml

aws apprunner create-service \
--cli-input-yaml file://apps/aws/apprunner-web.yaml

echo "Deployment Submitted."