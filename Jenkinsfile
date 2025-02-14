pipeline {
    agent any

    environment {
        FRONTEND_IMAGE = "rublin322/moonggeul-frontend:latest"
        BACKEND_IMAGE  = "rublin322/moonggeul-backend:latest"
        DEPLOY_HOST = "ubuntu@i12b206.p.ssafy.io"
        DEPLOY_PATH = "/home/ubuntu/moonggeul"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    echo "현재 브랜치: ${env.BRANCH_NAME}"
                    echo "현재 워크스페이스: ${env.WORKSPACE}"
                    // def deployBranches = ['main', 'dev']
                    // if (!deployBranches.contains(env.BRANCH_NAME)) {
                    //     error "현재 브랜치(${env.BRANCH_NAME})에서는 배포를 수행하지 않습니다."
                    // }
                }
            }
        }
        stage('Prepare Environment') {
            steps {
                withCredentials([file(credentialsId: 'env-file-content', variable: 'ENV_FILE_PATH')]) {
                    script {
                        def envContent = readFile(ENV_FILE_PATH)
                        writeFile file: '.env', text: envContent
                    }
                }
            }
        }
        stage('Build Frontend Docker Image') {
            steps {
                dir('frontend') {
                    sh "docker build -t ${FRONTEND_IMAGE} ."
                }
            }
        }
        stage('Build Backend Docker Image') {
            steps {
                dir('backend') {
                    sh "docker build -t ${BACKEND_IMAGE} ."
                }
            }
        }
        stage('Push Docker Images') {
            steps {
                withDockerRegistry([credentialsId: 'dockerhub-token', url: '']) {
                    sh "docker push ${FRONTEND_IMAGE}"
                    sh "docker push ${BACKEND_IMAGE}"
                }
            }
        }
        stage('Deploy to EC2') {
            steps {
                sshagent(credentials: ['ec2-ssh-key']) {
                    sh "scp -o StrictHostKeyChecking=no .env ${DEPLOY_HOST}:${DEPLOY_PATH}/.env"
                    sh "scp -o StrictHostKeyChecking=no docker-compose.yml ${DEPLOY_HOST}:${DEPLOY_PATH}/docker-compose.yml"
                    sh "scp -o StrictHostKeyChecking=no prometheus.yml ${DEPLOY_HOST}:${DEPLOY_PATH}/prometheus.yml"
                    sh "scp -o StrictHostKeyChecking=no nginx.conf ${DEPLOY_HOST}:${DEPLOY_PATH}/nginx.conf"
                    sh """
                    ssh -o StrictHostKeyChecking=no ${DEPLOY_HOST} '
                        cd ${DEPLOY_PATH} &&
                        docker compose down --remove-orphans &&
                        docker compose pull &&
                        docker compose up -d &&
                        docker image prune -f &&
                        rm -f ${DEPLOY_PATH}/.env
                    '
                    """
                }
            }
        }
    }
    
    post {
        always {
            echo '배포 파이프라인 종료'
        }
    }
}nginx.conf 