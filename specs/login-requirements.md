# Login requirements

Source: demo requirements for this project, drafted with AI help. Not official Sauce Demo requirements

Approved by: gmaroli (1-Dec-2026)

| ID  | Expected behaviour                                                                   |
| --- | ------------------------------------------------------------------------------------ |
| L1  | User with valid credentials reaches the products list                                |
| L2  | Incorrect password, does not allow the user to login and shows a clear error message |
| L3  | Submitting without a username shows error saying that username is required           |
| L4  | A locked-out user cannot login and is told that their account is locked              |
| L5  | Submitting with a username but without a password does not allow the user to login and shows an error saying that password is required |
| L6  | Submitting without a username and password does not allow the user to login and shows an error saying that username is required |
| L7  | Unknown username does not allow the user to login and shows a clear error message |
| L8  | A locked-out user with an incorrect password cannot login and is told that their account is locked |

# Test users

Credentials come from enviroment variables (see `.env.example`)

| User            | Username variable       | Password variable |
| --------------- | ----------------------- | ----------------- |
| Valid user      | `SAUCE_USERNAME`        | `SAUCE_PASSWORD`  |
| Locked-out user | `SAUCE_LOCKED_USERNAME` | `SAUCE_PASSWORD`  |

# Out of scope

Load testing and security testing
