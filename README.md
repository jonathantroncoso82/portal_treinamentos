# Portal de Capacitações Corporativas

Sistema completo de gerenciamento de cursos e capacitações corporativas com autenticação JWT, dashboard interativo e catálogo de cursos.

## Arquitetura

### Backend
- **Framework**: Spring Boot 3.2.0
- **Linguagem**: Java 17
- **Banco de Dados**: PostgreSQL 15
- **Autenticação**: JWT (JSON Web Tokens)
- **ORM**: JPA/Hibernate
- **Build**: Maven

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.0
- **Styling**: Tailwind CSS 3.4.0
- **HTTP Client**: Axios 1.6.2
- **Routing**: React Router 6.20.0

## Estrutura do Projeto

```
.
├── backend/
│   ├── src/main/java/com/navaflow/capacitacoes/
│   │   ├── controller/          # REST Controllers
│   │   ├── service/             # Lógica de negócio
│   │   ├── repository/          # Acesso a dados
│   │   ├── entity/              # Modelos JPA
│   │   ├── dto/                 # Data Transfer Objects
│   │   ├── security/            # Configuração de segurança
│   │   └── exception/           # Tratamento de exceções
│   ├── src/main/resources/
│   │   └── application.yml      # Configurações
│   └── pom.xml                  # Dependências Maven
├── frontend/
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   ├── pages/               # Páginas
│   │   ├── api/                 # Serviços de API
│   │   ├── App.jsx              # Componente raiz
│   │   └── main.jsx             # Entrada
│   ├── index.html               # HTML principal
│   ├── package.json             # Dependências npm
│   ├── vite.config.js           # Configuração Vite
│   └── tailwind.config.js       # Configuração Tailwind
├── docker-compose.yml           # Orquestração de containers
└── README.md                    # Este arquivo
```

## Pré-requisitos

- Java 17+
- Node.js 18+
- Maven 3.8+
- Docker e Docker Compose (opcional)
- PostgreSQL 15 (ou usar Docker)

## Instalação e Execução

### 1. Banco de Dados

**Opção A: Com Docker**
```bash
docker-compose up -d
```

**Opção B: PostgreSQL Local**
```bash
# Criar banco de dados
psql -U postgres -c "CREATE DATABASE capacitacoes_db;"
```

### 2. Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

O backend estará disponível em `http://localhost:8080/api`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## Endpoints da API

### Autenticação
- `POST /auth/login` - Login de usuário
- `POST /auth/logout` - Logout
- `POST /auth/refresh` - Renovar token de acesso

### Cursos
- `GET /courses` - Listar todos os cursos
- `GET /courses/{id}` - Obter curso por ID
- `GET /courses/status/{status}` - Listar cursos por status
- `POST /courses` - Criar novo curso (requer autenticação)
- `PUT /courses/{id}` - Atualizar curso (requer autenticação)
- `DELETE /courses/{id}` - Deletar curso (requer autenticação)

## Modelos de Dados

### User
- id (Long)
- email (String, único)
- password (String, criptografada)
- fullName (String)
- role (UserRole: ADMIN, INSTRUCTOR, STUDENT)
- active (Boolean)
- createdAt (LocalDateTime)
- updatedAt (LocalDateTime)

### Course
- id (Long)
- title (String)
- description (String)
- category (String)
- duration (Integer)
- status (CourseStatus: DRAFT, PUBLISHED, ARCHIVED)
- instructorId (Long)
- createdAt (LocalDateTime)
- updatedAt (LocalDateTime)

### Material
- id (Long)
- title (String)
- description (String)
- type (MaterialType: VIDEO, PDF, DOCUMENT, QUIZ)
- fileUrl (String)
- sequenceOrder (Integer)
- courseId (Long)
- createdAt (LocalDateTime)
- updatedAt (LocalDateTime)

### Enrollment
- id (Long)
- userId (Long)
- courseId (Long)
- status (EnrollmentStatus: ACTIVE, COMPLETED, DROPPED)
- progressPercentage (Integer)
- enrolledAt (LocalDateTime)
- completedAt (LocalDateTime)

## Segurança

- Autenticação via JWT
- Tokens com expiração configurável
- Refresh tokens para renovação de sessão
- CORS configurado para localhost
- Validação de entrada com Jakarta Validation
- Criptografia de senhas com BCrypt

## Configurações

### Backend (application.yml)
```yaml
jwt:
  secret: navaflow-capacitacoes-secret-key-change-in-production-environment-2024
  expiration: 86400000  # 24 horas
  refresh-expiration: 604800000  # 7 dias
```

## Próximos Passos (Ciclos Futuros)

- Ciclo 1: Funcionalidades de Matérias e Materiais
- Ciclo 2: Sistema de Inscrição e Progresso
- Ciclo 3: Avaliações e Certificados
- Ciclo 4: Relatórios e Analytics
- Ciclo 5: Melhorias de UX/UI e Performance

## Licença

MIT
