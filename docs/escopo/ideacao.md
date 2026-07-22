# Ideação — Visão de Produto

## Ideia principal

Portal web corporativo para gestão centralizada de treinamentos e capacitações, oferecendo suporte a múltiplos formatos de conteúdo, controle granular de acessos, acompanhamento de avaliações e notas, e conformidade com os requisitos do modelo CMMI (MPM). A solução atende equipes corporativas que precisam organizar, distribuir e monitorar o desenvolvimento de competências dos colaboradores em um único ambiente.

## Valor para o negócio

Centralização dos treinamentos corporativos em um único portal reduz custos operacionais com plataformas terceiras e logística presencial, estimando redução de até 35% nos gastos com capacitação. O controle granular de acessos, avaliações e notas aumenta a rastreabilidade do desenvolvimento dos colaboradores, contribuindo para conformidade com CMMI/MPM e reduzindo retrabalho em auditorias em até 50%. A disponibilização de múltiplos formatos de conteúdo tende a elevar o engajamento e a taxa de conclusão dos treinamentos em até 40%, impactando diretamente na produtividade das equipes e na retenção de talentos.

## Requisitos não funcionais

O portal deve garantir disponibilidade mínima de 99,5% ao mês, com janelas de manutenção programadas fora do horário comercial e monitoramento contínuo de uptime. O tempo de resposta das páginas deve ser inferior a 3 segundos para 95% das requisições em condições normais de carga, e o sistema deve suportar acessos simultâneos compatíveis com o volume da base de colaboradores corporativos sem degradação perceptível de performance. Conteúdos em vídeo e materiais pesados devem ser servidos via CDN para reduzir latência. Em relação à conformidade com a LGPD, todos os dados pessoais de colaboradores devem ser coletados com finalidade definida, armazenados de forma criptografada em repouso e em trânsito, e o sistema deve prever mecanismos de consentimento, exclusão e portabilidade de dados mediante solicitação. O acesso a dados sensíveis deve ser restrito por perfil e registrado em logs de auditoria com retenção mínima definida em política interna. Para atendimento ao CMMI nível MPM, o portal deve oferecer rastreabilidade completa de ações dos usuários, versionamento de conteúdos e relatórios de desempenho e conformidade exportáveis, garantindo evidências auditáveis dos processos de capacitação. A solução deve adotar autenticação segura, preferencialmente integrada ao diretório corporativo, com suporte a MFA, e seguir boas práticas de segurança da informação como OWASP Top 10.

## Personas

Colaboradores corporativos que buscam desenvolver competências por meio de cursos e materiais disponíveis no portal. Gestores e líderes de equipe que acompanham o progresso e desempenho dos seus times nos treinamentos. Equipe de RH e T&D responsável por cadastrar conteúdos, gerenciar trilhas de aprendizado e emitir relatórios. Administradores do sistema que controlam acessos, permissões e configurações da plataforma. Auditores e responsáveis pelo processo CMMI que utilizam registros de capacitação como evidência para avaliações de maturidade organizacional.

## Funcionalidades

- Gestão de cursos e trilhas de aprendizagem em múltiplos formatos (vídeo, documento, SCORM, etc.)
- Controle de acesso e perfis de usuário por função, área ou nível hierárquico
- Matrícula e inscrição de colaboradores em cursos e trilhas
- Acompanhamento de progresso e conclusão por usuário
- Aplicação e correção de avaliações e provas com registro de notas
- Emissão de certificados de conclusão
- Relatórios e dashboards de desempenho individual e por equipe
- Gestão de conteúdos e materiais de apoio (upload, versionamento e organização)
- Registro de histórico de treinamentos por colaborador
- Suporte a requisitos de conformidade e evidências para CMMI/MPM
- Notificações e lembretes de prazos e pendências de treinamento
- Administração centralizada de usuários, grupos e permissões

## Stakeholders

Diretor de RH ou de Pessoas (patrocinador executivo e aprovador final das iniciativas de capacitação), Gerente de T&D ou de Educação Corporativa (responsável pela curadoria de conteúdos e aprovação de trilhas), Equipe de TI ou Infraestrutura (aprova decisões técnicas de arquitetura, segurança e integrações), Colaboradores e Aprendizes (usuários finais impactados diretamente pelo portal), Gestores de Área ou Líderes de Equipe (influenciam a adesão das equipes e acompanham o progresso dos liderados), Equipe de Qualidade ou Processo (influencia requisitos relacionados ao CMMI e MPM, garantindo aderência ao modelo de maturidade), Auditoria e Compliance (informada sobre registros de capacitação, evidências e relatórios para fins regulatórios e de certificação), Alta Liderança ou Comitê Executivo (informada sobre indicadores de desempenho, cobertura de treinamentos e retorno sobre investimento em capacitação).

## Regras de negócio

Portal de gestão de treinamentos corporativos que deve suportar múltiplos formatos de conteúdo (vídeo, documento, SCORM, etc.), controle granular de acesso por perfil, trilha ou área organizacional, registro e rastreabilidade completa de avaliações e notas por colaborador, e aderência aos requisitos de evidência e medição do CMMI (MPM). Todo acesso a conteúdos e resultados de avaliações deve ser autenticado e auditável. Notas e conclusões só podem ser registradas após cumprimento mínimo de carga horária ou critérios definidos por curso. Avaliações devem ter gabarito versionado e não podem ser alteradas retroativamente após publicação. Certificados só são emitidos mediante aprovação formal conforme critérios do curso. Dados de desempenho devem ser consolidados para relatórios gerenciais compatíveis com as práticas de medição do CMMI. Conteúdos só ficam visíveis ao colaborador se ele possuir matrícula ativa no curso ou trilha correspondente. Administradores podem revogar acessos a qualquer momento, mas o histórico de conclusões e notas deve ser preservado e imutável. Cursos com pré-requisitos só podem ser iniciados após a conclusão validada dos cursos anteriores da trilha.

