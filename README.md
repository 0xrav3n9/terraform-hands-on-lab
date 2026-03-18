# Terraform Hands-On Lab

Welcome to the Terraform Hands-On Lab! This project is designed as an evolving guide to give you practical, step-by-step experience with Infrastructure as Code (IaC) using Terraform on AWS.

As we add new features and improve the infrastructure, this lab will grow. Each stage of the lab introduces new concepts, resources, and best practices.

## Prerequisites

Before you begin, ensure you have the following ready:

- An AWS Account.
- [Terraform](https://developer.hashicorp.com/terraform/install) installed on your local machine.
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) installed and configured with your AWS credentials (`aws configure`).

---

## Lab Stages

This repository is structured to help you understand how infrastructure and application code can live side-by-side, progressively adding complexity.

### Stage 1: Static Website Deployment (Current)

_Credit & Reference: This stage is based on the guide [Tu primer deploy con Terraform, AWS y GitLab CI/CD (Hello World!)](https://medium.com/@menchuxoyon/tu-primer-deploy-con-terraform-aws-gitlab-ci-cd-hello-world-5c06d914191b)._

In this first stage, we are building a fully automated, serverless static website hosted on AWS S3.

#### What you will learn

- How to provision basic AWS resources like S3 buckets.
- How to configure resource policies (S3 bucket policies) to control public access.
- How to manage IAM users and restrict permissions for CI/CD deployments.
- How application code and infrastructure code are separated but work together.

#### Components

1. **Infrastructure (`infra/`)**:
   - An AWS S3 bucket configured for static website hosting.
   - Bucket policies to allow public read access so anyone on the internet can view the site.
   - An IAM user (`github-deployer`) with restrictive permissions (only allowing uploads to the specific S3 bucket). This user is intended to be used by a CI/CD pipeline.
2. **Static Site (`site/`)**: A simple landing page consisting of HTML, CSS, and JavaScript. This serves as the content that will be deployed to the S3 bucket we just provisioned.

#### Hands-On Steps for Stage 1

**1. Provision the Infrastructure**
Navigate to the `infra` directory to review the Terraform code. Look closely at `main.tf` and `iam.tf` to understand the resources being created.

```bash
cd infra
terraform init    # Initialize Terraform and download AWS provider plugins
terraform plan    # Preview the changes
terraform apply   # Provision the resources (Type "yes" to confirm)
```

_Terraform will output the URL of your new S3 website bucket._

**2. Deploy the Website**
Now that the infrastructure is ready, you can deploy the website files. While the long-term goal is to use the `github-deployer` IAM user in a CI/CD pipeline, you can manually upload the files to test it out:

```bash
cd ../site
aws s3 sync . s3://<your-bucket-name>
```

_Replace `<your-bucket-name>` with the name of the bucket created by Terraform._

**3. View the Site**
Open your browser and navigate to the website endpoint URL provided by the Terraform output to see your live site!

**4. Clean Up**
When you are done experimenting, it's essential to tear down the infrastructure to avoid incurring unwanted AWS charges.

```bash
# Empty the bucket first
aws s3 rm s3://<your-bucket-name> --recursive

# Destroy the infrastructure
cd ../infra
terraform destroy
```

---

## What's Next?

_This section will be updated as new features (e.g., CloudFront CDN, Route53 Custom Domains, CI/CD integrations) are added to the lab! Stay tuned for more stages._
