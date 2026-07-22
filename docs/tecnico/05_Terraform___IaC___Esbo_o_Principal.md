# Terraform – Esboço IaC

```hcl
# main.tf – Portal de Capacitações Corporativas

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"
  name    = "capacitacoes-vpc"
  cidr    = "10.0.0.0/16"
  azs     = ["us-east-1a", "us-east-1b"]
  private_subnets  = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets   = ["10.0.101.0/24", "10.0.102.0/24"]
  enable_nat_gateway = true
}

module "rds" {
  source  = "terraform-aws-modules/rds/aws"
  engine  = "postgres"
  engine_version      = "15"
  instance_class      = "db.t3.medium"
  multi_az            = true
  storage_encrypted   = true
  deletion_protection = true
  db_subnet_group_name = module.vpc.database_subnet_group
}

resource "aws_ecs_cluster" "main" {
  name = "capacitacoes-cluster"
}

resource "aws_ecs_task_definition" "api" {
  family                   = "nestjs-api"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu    = "512"
  memory = "1024"
  container_definitions = jsonencode([{
    name  = "api"
    image = "<ECR_URI>:latest"
    portMappings = [{ containerPort = 3000 }]
    environment = [
      { name = "DB_HOST", value = module.rds.db_instance_address }
    ]
  }])
}

resource "aws_appautoscaling_target" "ecs" {
  max_capacity       = 10
  min_capacity       = 2
  resource_id        = "service/capacitacoes-cluster/nestjs-api"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_s3_bucket" "media" {
  bucket = "capacitacoes-media-prod"
  force_destroy = false
}

resource "aws_cognito_user_pool" "main" {
  name = "capacitacoes-users"
  mfa_configuration = "OPTIONAL"
  password_policy {
    minimum_length    = 12
    require_uppercase = true
    require_symbols   = true
  }
}
```
