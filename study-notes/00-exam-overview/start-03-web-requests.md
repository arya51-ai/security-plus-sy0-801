# What happens when you open a web page?

Maya opens the booking site at Pine Lake Motel. Room 12 will arrive at 6 p.m. The guest asks about a refund, so she selects **Refund**. The site replies `403 Forbidden`.

**Predict:** Did Maya fail to reach the site, or did something answer her? Keep that question in mind as you follow the message.

## Read the address from left to right

The browser is an app that asks for web content. Here's the example web address, also called a **URL**, for the room page:

```text
https://bookings.example/rooms/12
  |           |             |
 rules     site name       path
```

`https` tells the browser to use protected web communication. DNS can supply an IP address for `bookings.example`. The path `/rooms/12` tells the web service which resource Maya wants. DNS doesn't look up the room number.

## Reach the right service

Pine Lake has one street address, but a caller may want reservations or housekeeping. A computer can also offer several services at one IP address. A network **port** is a number that helps select the service, like a phone extension. It isn't a physical socket on the laptop.

For this example, the browser uses **Transmission Control Protocol (TCP)**, which delivers a stream of data in order and handles reliable delivery. HTTPS over TCP normally uses destination port **443** when the URL doesn't specify one. Other web transports exist; we're following one common trip.

At the motel, a **firewall** applies rules to decide which network traffic may pass. A simple rule might allow the staff network to contact the booking service on TCP port 443. The rule can consider addresses, the protocol and the port. It doesn't make Maya a manager.

## Protect the conversation

Would you read a guest's details over the phone to someone just because they answered at the expected extension? The browser also needs evidence about who answered.

**Transport Layer Security (TLS)** protects this conversation. In a typical browser visit, the site presents a digital certificate, an electronic ID. The browser checks whether it can trust the certificate and whether it matches the requested site name. A warning about that check is a reason to stop and ask for help before entering guest details.

Once established, the protected channel encrypts the contents so others along the route can't read them and lets the endpoints detect changes in transit. It doesn't guarantee that a guest typed the right arrival time or that the site belongs to the business Maya intended if she chose the wrong name.

## Ask, then read the reply

**Hypertext Transfer Protocol (HTTP)** defines the web messages. The **client** asks; the **server** provides the service and answers. HTTPS is HTTP protected by TLS. Here are two exchanges in plain English, not the exact messages on the wire:

```text
browser → booking app: Show Room 12.
browser ← booking app: Arrival at 6 p.m.

browser → booking app: Start a refund.
browser ← booking app: 403 Forbidden.
```

The `403` **is a reply**. A server understood the request and refused it. That code alone doesn't tell Maya which rule made the decision. If the booking app also says “Manager approval required,” she now has a useful reason and can refer the request to the manager.

## Change one clue

Suppose instead that the firewall records **blocked before connection** for this attempt. Would you expect a refund decision from the booking app over that connection?

No. The request couldn't reach the app that way. On a scenario question, separate **“no conversation”** from **“the conversation ended in no.”** A timeout by itself doesn't prove that a firewall was responsible.

## Sources

- [RFC 4949, client, server and protocol entries](../../source-material/primer/rfc4949.txt) and [RFC 9293, §2.2](../../source-material/primer/rfc9293.txt): service roles, TCP and ports.
- [RFC 9110, §§1.3, 4.2.2, 4.3.4 and 15.5.4](../../source-material/primer/rfc9110.txt): HTTP requests, HTTPS, certificate checks and 403.
- [RFC 8446, §1](../../source-material/primer/rfc8446.txt): TLS confidentiality and integrity.
- [Fortinet, firewall excerpts E2 and E4](../../source-material/d4/firewall.txt): packet filtering rules.
- [Security+ V8 objectives, §§1.3 and 4.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt): cryptographic protections and firewalls.

## Your turn

[Try four questions](../../practice-questions/start-03-web-requests.md) · Next: [Who can change a booking, and how would you know?](start-04-cloud-permissions-and-logs.md)
