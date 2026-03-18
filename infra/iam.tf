# Usuario IAM para Github. Empieza con CERO permisos.
resource "aws_iam_user" "deployer" {
  name = "github-deployer"
  tags = { Project = "hello-terraform" }
}

# Solo puede subir/borrar archivos en ESTE bucket específico.
resource "aws_iam_user_policy" "deployer_s3" {
  name = "deploy-to-website-bucket"
  user = aws_iam_user.deployer.name
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "UploadToWebsiteBucket"
        Effect = "Allow"
        Action = [
          "s3:PutObject",
          "s3:DeleteObject",
          "s3:ListBucket"
        ]
        Resource = [
          aws_s3_bucket.website.arn,
          "${aws_s3_bucket.website.arn}/*"
        ]
      }
    ]
  })
}
