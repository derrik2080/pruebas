pipeline {
    agent any

    tools {
        nodejs 'NODEJS'
    }

    stages {
        stage('Clonado') {
            steps {
                git branch: 'main', url: 'https://github.com/derrik2080/pruebas.git'
            }
        }
        stage('Instalación') {
            steps {
                bat 'npm install'
            }
        }
        stage('Test') {
            steps {
                bat 'npm test'
            }
        }
        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Simulando despliegue de la aplicación a producción...'
            }
        }
    }
}
