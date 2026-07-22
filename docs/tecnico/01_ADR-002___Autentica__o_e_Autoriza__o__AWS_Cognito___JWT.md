# ADR-002 – Autenticação e Autorização: AWS Cognito + JWT

## Status
Aceito

## Contexto
O portal possui 5 perfis distintos (Colaborador, Gestor, RH/T&D, Administrador, Auditor), integração com diretório corporativo e requisito de MFA e rastreabilidade LGPD/CMMI.

## Decisão
Deletar autenticação ao **AWS Cognito** com federação SAML/OIDC para SSO corporativo. Tokens JWT (RS256) validados em cada requisição pelo guard NestJS. Perfis mapeados em Cognito Groups → claims JWT.

## Consequências
- ✅ MFA nativo, sem implementação custom.
- ✅ Integração SAML/OIDC com AD/LDAP corporativo sem código adicional.
- ✅ Tokens validados offline no NestJS (sem round-trip ao Cognito por requisição).
- ⚠️ Rotação de chaves JWKS deve ser monitorada — implementar cache com TTL de 1h.
- ⚠️ Logout requer blacklist de tokens ou uso de refresh token curto (15 min).
