provider "aws" { region = var.primary_region, alias = "primary" }
provider "aws" { region = var.secondary_region, alias = "secondary" }
data "aws_caller_identity" "current" {}
resource "aws_kms_key" "platform" { provider = aws.primary, description = "Roundz platform encryption key", deletion_window_in_days = 30, enable_key_rotation = true }
resource "aws_s3_bucket" "documents" { provider = aws.primary, bucket = "${var.project}-${var.environment}-documents-${data.aws_caller_identity.current.account_id}" }
resource "aws_s3_bucket_server_side_encryption_configuration" "documents" { provider = aws.primary, bucket = aws_s3_bucket.documents.id, rule { apply_server_side_encryption_by_default { kms_master_key_id = aws_kms_key.platform.arn, sse_algorithm = "aws:kms" } } }
resource "aws_ecr_repository" "services" { provider = aws.primary, for_each = toset(["auth", "user", "rider", "trip", "matching", "tracking", "wallet", "payment", "notification", "analytics", "admin", "kyc"]), name = "${var.project}/${each.key}-service", image_tag_mutability = "IMMUTABLE", image_scanning_configuration { scan_on_push = true } }
resource "aws_cognito_user_pool" "customers" { provider = aws.primary, name = "${var.project}-${var.environment}-customers", mfa_configuration = "OPTIONAL", sms_authentication_message = "Your Roundz OTP is {####}" }
resource "aws_secretsmanager_secret" "platform" { provider = aws.primary, name = "${var.project}/${var.environment}/platform", kms_key_id = aws_kms_key.platform.arn }
# Wire account-specific VPC, EKS, MSK, RDS PostgreSQL, ElastiCache Redis, WAF, CloudFront, Route53,
# ALB controller, SNS, SQS retry queues and cross-region disaster recovery modules here.
