output "documents_bucket" { value = aws_s3_bucket.documents.bucket }
output "ecr_repositories" { value = { for name, repo in aws_ecr_repository.services : name => repo.repository_url } }
output "customer_user_pool_id" { value = aws_cognito_user_pool.customers.id }
