# BankLeumiTechnicalExercise

This is an exmple of backstage & jenkins project.

To see the documentation of backstage, please visit:
# [Backstage](https://backstage.io)

To see the documentation of jenkins, please visit:
# [Jenkins](https://www.jenkins.io/doc/)


## Getting Started
1. As a start, chack the prequsties requirments hare:
https://backstage.io/docs/getting-started/#prerequisites

Clone the repository:

```sh
git clone
```

To start the app, run:

```sh
yarn install
```

Before starting the app, you need to set up this environment variable:

```sh
export NODE_OPTIONS=--no-node-snapshot
export AUTH_GITHUB_CLIENT_SECRET={your_github_client_secret}
export JENKINS_API_KEY={your_jenkins_api_key}
export AUTH_GITHUB_CLIENT_ID={your_github_client_id}
export GITHUB_TOKEN={your_github_token}
```

Then, run the following command to start the Backstage app:

```sh
yarn start
```

You can now access the Backstage app at `http://localhost:3000`.

2. For jenkins setup, please use this docker command:

```sh
docker run -u root -p 8080:8080 -p 50000:50000 --restart=on-failure -v /var/run/docker.sock:/var/run/docker.sock -v jenkins_home:/var/jenkins_home -v $(which docker):$(which docker)  jenkins/jenkins:lts-jdk17
```

We need to run the image as root user to be able to access the docker daemon from within the container.

After running the command, you can access Jenkins at `http://localhost:8080`.

3. To see the integration between Backstage & Jenkins, you can do the following:
    1. Go to http://localhost:3000/catalog?filters%5Bkind%5D=component&filters%5Buser%5D=all, press "Home" button.
    ![alt text](./images/home.png)
    2. Click on "jenkins" component, and see the Jenkins build status, if there any.
    ![alt text](./images/jenkinsstatusbutton.png)
    like this:
    ![alt text](./images/jenkinsstatus.png)


    Or:
    1. In Backstage, navigate to http://localhost:3000/create?filters%5Bkind%5D=template&filters%5Buser%5D=all, press "Create" button.
    ![alt text](./images/createbutton.png)
    2. Select the "Jenkins Job" template and click "Choose".
    ![alt text](./images/jenkinstemplate.png)

    3. Fill in the required fields and click "Create".

    Now, you should see the new Jenkins job created in your Jenkins instance.
    like this:
    ![alt text](./images/jenkinsjobstatus.png)

4. To see the intergration between Backstage & github, you can do the following:
    1. In Backstage, navigate to http://localhost:3000/create?filters%5Bkind%5D=template&filters%5Buser%5D=all.
    ![alt text](./images/githubtemplate.png)
    2. Select the "GitHub Example" template and click "Choose".
    3. Fill in the required fields and click "Create".

    Now, you should see the new GitHub repository created in your GitHub account.
    like this:
    ![alt text](./images/githubjobstatus.png)

