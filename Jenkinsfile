pipeline {
    agent any

    stages {
        stage('Build Docker Images') {
            steps {
                sh '/usr/local/bin/docker compose down'
                sh '/usr/local/bin/docker compose up --build -d'
            }
        }

        stage('Check Running Containers') {
            steps {
                sh '/usr/local/bin/docker ps'
            }
        }
    }
}