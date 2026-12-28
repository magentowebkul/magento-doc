# Set up Firebase for push verification

The storefront registers the customer's browser for notifications. Magento sends the verification code through the Firebase Cloud Messaging (FCM) HTTP v1 API using a service account. Use a Firebase project that belongs to the store. [FCM HTTP v1 authorization](https://firebase.google.com/docs/cloud-messaging/send/v1-api)

## Register the storefront

1. Open the [Firebase Console](https://console.firebase.google.com/) and select or create your project.
2. Open **Project settings > General** and register a **Web app** for the storefront.
3. Open the app's SDK configuration. In Magento, go to **Stores > Configuration > Webkul > Two Factor Auth**. Choose **Default Config** in the scope selector, enable the module, and select **Push Notification** under **Send Otp Via**. Enter the values from the same Firebase project.

Magento shows **Firebase Auth JSON File**, **FCM Storage Bucket**, and **Measurement Id** only at **Default Config**. Websites and store views inherit those three values.

| Firebase web app value | Magento field |
| --- | --- |
| `apiKey` | Web API Key |
| `authDomain` | FCM Auth Domain |
| `projectId` | FCM Project Id |
| `storageBucket` | FCM Storage Bucket |
| `messagingSenderId` | Messaging Sender Id |
| `appId` | FCM App Id |
| `measurementId` | Measurement Id |

The Magento form requires **Measurement Id**. If the Firebase web app configuration omits it, review the project's Analytics setup before saving.

## Authorize Magento to send notifications

1. Enable the Firebase Cloud Messaging API for the project. Use a service account authorized to send messages to that project.
2. In **Project settings > Service accounts**, generate a private key and download the service account JSON.
3. Before uploading it, have your hosting team restrict public HTTP access to the module's credential directory under `media/twofactorauth/jsonfile/`. Magento must be able to read the file. Upload it through **Firebase Auth JSON File** in Magento Admin.

## Match the web push keys

Web push uses a VAPID key pair. In Firebase, open **Project settings > Cloud Messaging > Web configuration > Web Push certificates** and configure the key pair for the project. [Firebase web credentials](https://firebase.google.com/docs/cloud-messaging/js/client)

Enter the public key in the Magento **Public Key** field. In 5.0.8, the browser reads its public key from Magento's deployment configuration. Have the deployment administrator check that `vapid_publickey` and `vapid_privatekey` belong to the pair configured in Firebase. The module can generate a local pair if one is missing. Saving the Admin field alone does not synchronize the two systems.

## Verify browser enrollment

Save the settings. From the storefront, check that `firebase-messaging-sw.js` loads from the storefront base URL. If your deployment uses a read-only web root, include the module's service worker in the published storefront files. Open the storefront over HTTPS, sign in with a test customer, allow notifications, and confirm that the registered browser receives the verification code.
