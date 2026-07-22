# C4 – Nível 1: Contexto

```mermaid
C4Context
  title Portal de Capacitações Corporativas – Contexto

  Person(colab, "Colaborador", "Acessa cursos e avaliações")
  Person(gestor, "Gestor/RH/T&D", "Gerencia trilhas e relatórios")
  Person(auditor, "Auditor CMMI", "Consulta evidências e logs")

  System(portal, "Portal de Capacitações", "Gestão de cursos, trilhas, avaliações e certificados")

  System_Ext(idp, "Diretório Corporativo", "SAML/OIDC – SSO")
  System_Ext(ses, "AWS SES", "E-mail corporativo")
  System_Ext(cdn, "CloudFront CDN", "Entrega de mídia e frontend")

  Rel(colab, portal, "Acessa via HTTPS")
  Rel(gestor, portal, "Gerencia via HTTPS")
  Rel(auditor, portal, "Consulta relatórios")
  Rel(portal, idp, "Autentica via SAML/OIDC")
  Rel(portal, ses, "Envia notificações")
  Rel(portal, cdn, "Serve assets e mídia")
```
