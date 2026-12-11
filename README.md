# TestingOps deploy gate trial

Public trial repository for the TestingOps GitHub App's custom deployment protection rule.
The `production` environment is protected by the TestingOps AI app: a deployment waits until the
TestingOps tests selected for the deployed commit have passed.

The deploy job below only prints a line; nothing is deployed anywhere.
