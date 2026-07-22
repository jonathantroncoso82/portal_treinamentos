# ADR-001 – Runtime de Backend: ECS Fargate + NestJS

## Status
Aceito

## Contexto
O portal exige auto-scaling, isolamento de domínios (Cursos, Matrículas, Certificados, Auditoria) e conformidade LGPD/CMMI sem overhead de gerenciamento de servidores.

## Decisão
Adotar **NestJS** em containers Docker gerenciados pelo **ECS Fargate**, com auto-scaling por CPU/memória via Application Auto Scaling.

## Consequências
- ✅ Sem gerenciamento de EC2; patching gerenciado pela AWS.
- ✅ Módulos NestJS mapeiam 1:1 com domínios de negócio.
- ✅ Escalonamento horizontal transparente.
- ⚠️ Cold-start em Fargate pode impactar p95 de latência — mitigado com `desiredCount` mínimo ≥ 2 por serviço.
- ⚠️ Custo maior que Lambda para cargas contínuas — aceitável dado SLA 99,5%.
