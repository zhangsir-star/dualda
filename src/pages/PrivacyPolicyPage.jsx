import PolicyPage from '../components/PolicyPage'

const content = `In the following Privacy Policy we explain what personal data we collect, why we collect it and how we use it.

The Privacy Policy applies to collection of your information on our website and via any channel that you may interact with us, including but not limited to, email, phone, live chat, messengers and social media.

By accessing and viewing our web-site or interacting with us offline, you agree to our Terms and Conditions and to any activity described in the Privacy Policy. If you do not agree, please restrict yourself from using our web-site.

Please note that the information contained below can be checked and changed at any time. We therefore recommend that you regularly review this data protection policy. When you visit our website we collect and use your personal data to the following extent and for the following purposes:

Purpose of the collection, processing and use of personal information

When you visit our web-site, our servers temporarily save every access in a log file.

We collect the following data:
The IP address of the requesting computer,
Date and time of access,
Name and URL of the data accessed,
The website from which our domain was accessed,
The operating system of your computer and the browser you are using,
The country from which our website is accessed
The name of your internet access provider.

This data is collected and processed in order to enable the use of our web-site (connection establishment), to permanently guarantee system security and stability, to optimize our web-site and to carry out internal statistical evaluations. The IP address is only evaluated in the event of attacks on the network infrastructure of this web-site and for statistical purposes.

In order to receive the newsletter or to contact us using the form, the following personal data must be truthfully entered:
Your email address
Login
Language
First name
Surname
Company’s name*
Title*
Company’s legal or physical address (full postal address with zip-code, city, state)*
Country
Telephone number

We need this information to process your concerns, to be able to send you the newsletter, if you have given your consent, and / or to use the data for marketing purposes, as described below.
(* - for business clients)

In order to make order, the following data must be truthfully entered:
Debit or credit card information
Banking information or any other data needed for payment implementation
Shipping Address

This information is used to process your orders and successful delivery.

Telephone number
By providing a telephone number and submitting form at our website you are consenting to be contacted by SMS text message. Message & data rates may apply. You can reply STOP to opt-out of further messaging.

Disclosure of data to third parties

We only disclose your data if you have given your consent, or we are legally obliged to do so. We reserve the right to disclose your information to affiliated companies and advertising agencies commissioned by us, as this is necessary in the context of the use of the website, for the analysis of your user behavior and for the optimization of the website. We also reserve the right to disclose your data to shipping companies, as it is needed for successful delivery of the purchased products. The use of the data disclosed for these purposes by the third parties is strictly limited to the stated purposes.

Marketing use

By registering for the newsletter, you expressly agree that we use your address and personal data for marketing campaigns such as the delivery of the newsletter and / or the sending of catalogs. You can withdraw your consent at any time.

We are entitled to commission third parties with the technical handling of marketing campaigns and accordingly have the right to make your personal data available to third parties for this purpose.

Transfer of personal data abroad

We are entitled to forward your data to third parties abroad if this is necessary in connection with marketing campaigns or successful delivery of purchased products. These third parties are obliged to maintain the privacy of users to the same extent as the provider.

Update, deletion and correction of personal data

You have the right to ask for information about your personal data stored by us at any time. Requests for information must be submitted in writing with proof of identity. You are also entitled to request that your data stored by us be deleted or corrected at any time.

You can also unsubscribe from the newsletter sent electronically to your email address at any time. Please note that the law requires certain data to be kept for a certain period of time. Such data must therefore remain stored with us until these deadlines. We lock this data in our system and only use it to fulfill these legal requirements.

Data protection

We use appropriate technical and organizational security measures that we consider appropriate to protect the data we have stored from manipulation, partial or complete loss and unauthorized access by third parties. Our security measures are continuously adapted in line with technological developments.

We also take our own internal data protection very seriously. Our employees and the service companies commissioned by us are obliged to maintain confidentiality and to comply with data protection regulations. Furthermore, access to personal data is only granted to the extent necessary.

Cookies

In order to make visiting our website attractive and to enable the use of certain functions, we use ‘cookies’ on our website. These are small text files that are saved on your device and that store certain settings and data for exchange with our system via your browser. Some of the cookies we use are deleted at the end of the browser session. Other cookies remain on your device and enable us to recognize your browser the next time you visit. Cookies contain no personal data and can therefore not be assigned to any user. Based on cookie technology, we only receive anonymized information. Please note that certain cookies are already set as soon as you enter our web-site.

Tracking tools

This website uses Google (Universal) Analytics, a web analytics service provided by Google Inc. Google (Universal) Analytics uses methods that enable your use of the web-site to be analyzed. The information generated about your use of this website is usually transferred to a Google server.

The information is used to evaluate the use of our website, to compile reports on the activities on our website and to provide other services related to the use of the website for the purposes of market research and the needs-based design of the website.

Social media

On our website we have built dynamic links to various social networks. You will find a selection of social networks which you can access from our website. If you click the button of a specific social network and are logged into the relevant social network at the same time, the operator of the social network will recognize this.

If you do not want the data collected via our web-site to be assigned directly to your profile on the selected social network, you must log out of the social networks before visiting our web-site.

Questions

By continuing to view and use this web-site, you acknowledge and agree to the Privacy Policy detailed above. If you have any questions about data protection or would like for your data to be corrected or deleted, please contact us.`

const headings = new Set([
  'Purpose of the collection, processing and use of personal information',
  'Disclosure of data to third parties',
  'Marketing use',
  'Transfer of personal data abroad',
  'Update, deletion and correction of personal data',
  'Data protection',
  'Cookies',
  'Tracking tools',
  'Social media',
  'Questions',
])

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      {content.split('\n\n').map((paragraph, index) => {
        if (headings.has(paragraph)) {
          return <h2 key={index} className="heading-serif pt-3 text-3xl text-brown-900 md:text-4xl">{paragraph}</h2>
        }

        return <p key={index} className="whitespace-pre-line">{paragraph}</p>
      })}
    </PolicyPage>
  )
}
