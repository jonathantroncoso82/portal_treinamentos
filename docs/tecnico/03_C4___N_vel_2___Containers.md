# C4 – Nível 2: Containers

```mermaid
C4Container
  title Portal de Capacitações – Containers

  Container(fe, "Frontend Next.js", "TypeScript/Next.js", "SSR/SSG, entregue via CloudFront")
  Container(api, "API NestJS", "TypeScript/NestJS", "REST, módulos de domínio, ECS Fargate")
  Container(cognito, "AWS Cognito", "Managed", "AuthN/AuthZ, MFA, SAML/OIDC")
  ContainerDb(rds, "PostgreSQL RDS", "Multi-AZ", "Dados transacionais, auditoria imutável")
  Container(s3, "AWS S3", "Object Storage", "Vídeos, PDFs, SCORM, URLs pré-assinadas")
  Container(sqs, "SQS / BullMQ", "Queue", "Notificações assíncronas")
  Container(cw, "CloudWatch", "Observability", "Logs, métricas, alertas SLA")

  Rel(fe, api, "REST/HTTPS + JWT")
  Rel(fe, cognito, "OAuth2/OIDC")
  Rel(api, rds, "TCP/TLS")
  Rel(api, s3, "SDK – URLs pré-assinadas")
  Rel(api, sqs, "Publica eventos")
  Rel(api, cw, "Logs e métricas")
```
