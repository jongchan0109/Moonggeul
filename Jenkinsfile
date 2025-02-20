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
                    def deployBranches = ['master', 'dev', 'back']
                    if (!deployBranches.contains(env.BRANCH_NAME)) {
                        error "현재 브랜치(${env.BRANCH_NAME})에서는 배포를 수행하지 않습니다."
                    }
                }
            }
        }
        stage('Prepare Environment') {
            steps {
                script {
                    def envFiles = [
                        'front-env-content': '.env.frontend',
                        'back-env-content': '.env.backend',
                        'mysql-env-content': '.env.mysql',
                        'redis-env-content': '.env.redis',
                        'grafana-env-content': '.env.grafana'
                    ]

                    envFiles.each { credId, fileName ->
                        withCredentials([file(credentialsId: credId, variable: 'ENV_PATH')]) {
                            def envContent = readFile(ENV_PATH)
                            writeFile file: fileName, text: envContent
                        }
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
                    script {
                        def envFiles = ['.env.frontend', '.env.backend', '.env.mysql', '.env.redis', '.env.grafana']

                        // 환경 변수 파일 전송
                        envFiles.each { fileName ->
                            sh "scp -o StrictHostKeyChecking=no ${fileName} ${DEPLOY_HOST}:${DEPLOY_PATH}/${fileName}"
                        }

                        // 기타 배포 관련 파일 전송
                        def deployFiles = ['docker-compose.yml', 'nginx.conf', 'prometheus.yml']
                        deployFiles.each { fileName ->
                            sh "scp -o StrictHostKeyChecking=no ${fileName} ${DEPLOY_HOST}:${DEPLOY_PATH}/${fileName}"
                        }

                        // 원격 서버에서 배포 스크립트 실행
                        sh """
                        ssh -o StrictHostKeyChecking=no ${DEPLOY_HOST} '
                            cd ${DEPLOY_PATH} &&
                            docker compose down --remove-orphans &&
                            docker network create moonggeul-network || true &&
                            docker compose pull &&
                            docker compose up -d &&
                            docker image prune -f &&
                            ${envFiles.collect { "rm -f ${DEPLOY_PATH}/${it}" }.join(' && ')}
                        '
                        """
                    }
                }
            }
        }
    }
    
    post {
        always {
            echo '배포 파이프라인 종료'
        }
    }
}