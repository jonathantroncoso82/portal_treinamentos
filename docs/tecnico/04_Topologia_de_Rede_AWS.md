# Topologia de Rede AWS

```
┌─────────────────────────────────────────────────────────┐
│  AWS Region (us-east-1)                                 │
│                                                         │
│  ┌──────────────┐   ┌──────────────────────────────┐   │
│  │  CloudFront  │──▶│  S3 (assets + mídia SCORM)   │   │
│  │  (CDN/WAF)   │   └──────────────────────────────┘   │
│  └──────┬───────┘                                       │
│         │ HTTPS                                         │
│  ┌──────▼───────────────────────────────────────────┐  │
│  │  VPC                                             │  │
│  │  ┌─────────────────┐  ┌──────────────────────┐  │  │
│  │  │  Public Subnet  │  │  Private Subnet       │  │  │
│  │  │  ALB (HTTPS)    │  │  ECS Fargate Tasks   │  │  │
│  │  │  NAT Gateway    │  │  (NestJS API)        │  │  │
│  │  └────────┬────────┘  └──────────┬───────────┘  │  │
│  │           │ → ECS Tasks          │              │  │
│  │  ┌────────▼──────────────────────▼───────────┐  │  │
│  │  │  Isolated Subnet                          │  │  │
│  │  │  RDS PostgreSQL Multi-AZ                  │  │  │
│  │  │  (SG: apenas ECS Tasks)                   │  │  │
│  │  └───────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  AWS Cognito │ SES │ SQS │ CloudWatch (fora da VPC)     │
└─────────────────────────────────────────────────────────┘
```

**Zonas:** 2 AZs mínimo (Multi-AZ RDS + ECS tasks distribuídas).
**Segurança:** Security Groups restritivos por camada; WAF no CloudFront (OWASP rules).
