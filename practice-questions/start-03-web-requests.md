# Practice: What happens when you open a web page?

[Lesson](../study-notes/00-exam-overview/start-03-web-requests.md) · [RFC 4949 glossary](../source-material/primer/rfc4949.txt) · [RFC 9293 §2.2](../source-material/primer/rfc9293.txt) · [RFC 9110 §§4.2.2 and 15.5.4](../source-material/primer/rfc9110.txt) · [RFC 8446 §1](../source-material/primer/rfc8446.txt) · [Firewall excerpts E2 and E4](../source-material/d4/firewall.txt) · [V8 objectives 1.3 and 4.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

## 1
Maya moves from /rooms/12 to /rooms/14 on the same HTTPS site. Which part of the web address did she change?
- A. The path identifying the requested resource
- B. The name used to look up the site
- C. The protocol used for the browser conversation
- D. The destination port for the service

**Answer:** A
**Explanation:** The path tells the web service which resource to return. The two rooms can share the same site name, protocol and port.
**Not B:** The site name is the host DNS looks up, such as bookings.example. Moving from room 12 to room 14 does not change that name.
**Not C:** The protocol is the https or http part of the address. Both room pages on this site still use HTTPS.
**Not D:** The destination port selects the web service, usually 443 for HTTPS. Changing the room path does not change that port.

## 2
The firewall record for a booking connection says “TCP, destination port 443, allowed.” What does 443 identify in this example?
- A. The network address assigned to the clerk's laptop
- B. The status of the clerk's refund request
- C. The usual TCP service port for HTTPS
- D. The number of the room being viewed

**Answer:** C
**Explanation:** A destination port helps select a service at an address. Port 443 is the default for HTTPS over TCP, but the port number alone doesn't prove that a secure connection succeeded.
**Not A:** The laptop's network address is an IP address. Port 443 is a service number on the destination, not the clerk's address.
**Not B:** A refund status would come from the booking app. The firewall line only records protocol, port and allow or block.
**Not D:** A room number is part of the web path, such as /rooms/12. Port 443 identifies the HTTPS service, not the room.

## 3
The booking site's certificate checks pass and the browser establishes a protected TLS connection. What protection does this provide?
- A. It confirms that the guest entered the right arrival date on the form.
- B. It hides the contents and lets endpoints detect changes in transit.
- C. It gives the signed-in clerk permission to approve guest refunds.
- D. It keeps a recoverable copy of the booking on the laptop.

**Answer:** B
**Explanation:** TLS protects the conversation between endpoints. A wrong date can still travel securely, and the app still decides who can issue refunds.
**Not A:** TLS protects the conversation. A guest can still type the wrong arrival date, and that wrong value can travel securely.
**Not C:** Refund permission is an authorization decision in the app. A protected TLS connection does not make the clerk a manager.
**Not D:** TLS protects data in transit between browser and site. It does not save a recoverable booking copy on the laptop.

## 4
The browser receives a fresh HTTP 403 response for a refund request. Which conclusion is supported by that response alone?
- A. The laptop failed to obtain its own IP address.
- B. The browser could not find the site's address.
- C. The firewall blocked the connection before any web reply arrived.
- D. A server understood the request and refused to fulfill it.

**Answer:** D
**Explanation:** A 403 is a web response, so something answered. The code alone doesn't identify the exact rule or prove that Maya's role caused the refusal.
**Not A:** A missing laptop IP address would stop the connection earlier. A 403 means a web reply already came back.
**Not B:** Failure to find the site's address is a name-lookup problem. The browser received an HTTP response, so it reached a server.
**Not C:** A firewall block before any reply would mean no HTTP status arrived. A 403 is itself a web reply.
