# BetterNet Backend

Go backend API with Swagger documentation.

## Project Structure

```
backend/
├── config/              # Configuration files
├── handlers/            # HTTP request handlers
├── middleware/          # Custom middleware
├── routes/              # Route definitions
├── docs/                # Auto-generated Swagger docs
├── main.go              # Application entry point
└── go.mod               # Go module dependencies
```

## Prerequisites

- Go 1.21 or higher
- [Swag](https://github.com/swaggo/swag) for generating Swagger documentation

## Installation

### Install Swag
```bash
go install github.com/swaggo/swag/cmd/swag@latest
```

### Install dependencies
```bash
go mod download
```

### Setup environment variables
```bash
copy .env.example .env
```

Edit `.env` to configure your environment settings.

## Generate Swagger Documentation

Before running the server, generate the Swagger documentation:

```bash
swag init
```

This will create a `docs` folder with the generated documentation.

## Running the Server

### Development mode
```bash
go run main.go
```

### With environment variables
```bash
set PORT=7007 && set ENVIRONMENT=development && go run main.go
```

The server will start on port **7007** by default.

## API Endpoints

- **Health Check**: `GET http://localhost:7007/health`
- **Ping**: `GET http://localhost:7007/api/v1/ping`
- **Swagger UI**: `http://localhost:7007/swagger/index.html`

## Building for Production

```bash
go build -o betternet.exe
```

Run the compiled binary:
```bash
set ENVIRONMENT=production && betternet.exe
```

## Development Workflow

1. Make changes to handlers or routes
2. Update Swagger comments if API changes
3. Regenerate Swagger docs: `swag init`
4. Run the server: `go run main.go`

## Project Features

- ✅ Clean project structure
- ✅ CORS middleware configured
- ✅ Custom logger middleware
- ✅ Environment-based configuration
- ✅ Swagger/OpenAPI documentation
- ✅ Organized route handling
- ✅ Production-ready setup

## Adding New Endpoints

1. Create handler in `handlers/` directory
2. Add route in `routes/routes.go`
3. Add Swagger comments to handler
4. Run `swag init` to update documentation
