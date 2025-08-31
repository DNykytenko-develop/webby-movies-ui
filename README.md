# Webby Movies Application

## Docker Setup and Usage

Follow these steps to run the Webby Movies application using Docker:

### 1. Install Docker
First, make sure you have Docker installed on your system

### 2. Run the Backend API
Start the backend service using the official WebbyLab image:
```bash
docker run --name movies-api -p 8001:8000 webbylabhub/movies
```

This command:
- Creates a container named "movies-api"
- Maps port 8001 on your host to port 8000 in the container
- Uses the official webbylabhub/movies image

### 3. Run the Frontend Application
Start the frontend application with the following command:
```bash
docker run --name movies-ui -p 3001:3000 -e API_URL=http://localhost:8001/api/v1 easportstng/movies-app-ui
```

This command:
- Creates a container named "movies-ui"
- Maps port 3001 on your host to port 3000 in the container
- Sets the API_URL environment variable to connect to your backend
- Uses the easportstng/movies-app-ui image

### 4. Access the Application
Open your browser and navigate to http://localhost:3001 to use the application.

### 5. Custom API URL Configuration
If you need to use a different API URL (for example, if your backend runs on a different port or host), modify the docker run command:
```bash
docker run --name movies-ui -p 3001:3000 -e API_URL=YOUR_CUSTOM_API_URL easportstng/movies-app-ui
```

Replace `YOUR_CUSTOM_API_URL` with your actual API endpoint.

### 6. Port Configuration
You can change the host port to any available port by modifying the first number in the port mapping:
```bash
# To use port 3000 instead of 3001
docker run --name movies-ui -p 3000:3000 -e API_URL=http://localhost:8001/api/v1 easportstng/movies-app-ui

# To use port 5000
docker run --name movies-ui -p 5000:3000 -e API_URL=http://localhost:8001/api/v1 easportstng/movies-app-ui
```