package routes

import (
	"betternet/handlers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		// Health check
		v1.GET("/ping", handlers.PingHandler)

		// Add more routes here
		// Example:
		// users := v1.Group("/users")
		// {
		//     users.GET("/", handlers.GetUsers)
		//     users.POST("/", handlers.CreateUser)
		// }
	}
}
