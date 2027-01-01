# Practice: How does the laptop find the booking site?

[Lesson](../study-notes/00-exam-overview/start-02-network-addresses.md) · [RFC 4949 glossary](../source-material/primer/rfc4949.txt) · [RFC 1122 §3.3.1](../source-material/primer/rfc1122.txt) · [RFC 9724 §2.1](../source-material/primer/rfc9724.txt) · [RFC 2131 §1](../source-material/primer/rfc2131.txt) · [RFC 1034 §2.4](../source-material/primer/rfc1034.txt) · [ICANN on caching](../source-material/d2/icann-dns.txt) · [V8 objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

## 1
The motel lends a new tablet an IP address for eight hours when it joins staff Wi-Fi. Which service arranged that loan?
- A. DNS, the name directory
- B. The default gateway, which forwards traffic
- C. DHCP, the network configuration service
- D. The booking app, which manages reservations

**Answer:** C
**Explanation:** A time-limited address assignment is a DHCP lease. DNS answers a different question: which address goes with a name?
**Not A:** DNS looks up an address for a site name. The tablet already needed its own IP address when it joined Wi-Fi.
**Not B:** The default gateway forwards packets to other networks. It does not lend the tablet its eight-hour address.
**Not D:** The booking app manages reservations. Joining staff Wi-Fi is a network setup step, not a reservation task.

## 2
The tablet already has an IP address. The browser needs an address for bookings.example and has no saved answer. What should supply that information?
- A. A DNS lookup for the site name
- B. A new DHCP lease for the tablet
- C. The MAC address of the tablet's Wi-Fi adapter
- D. The address of the office printer

**Answer:** A
**Explanation:** The browser needs the destination's address, which DNS can supply. Renewing the tablet's lease concerns its own network settings.
**Not B:** A DHCP lease gives the tablet its own network settings. The browser is asking where bookings.example is, not for a new tablet address.
**Not C:** A MAC address labels the tablet's Wi-Fi adapter on the local link. It does not tell the browser the booking site's IP address.
**Not D:** The printer's address is for a local device. The browser needs the address that belongs to the site name.

## 3
The motel's internet connection fails, but the staff LAN stays up. Which task can still work using only that LAN?
- A. Retrieving a new reservation from the remote booking site
- B. Sending an arrival update to the provider's online app
- C. Receiving a fresh reply from a directory server outside the motel
- D. Sending a job directly to the printer on the same LAN

**Answer:** D
**Explanation:** The tablet can reach a printer on its own local network without crossing the failed internet link. The other tasks require a response from outside the motel.
**Not A:** The booking site is remote. Retrieving a new reservation needs the failed internet connection, not only the staff LAN.
**Not B:** The provider's online app is outside the motel. An arrival update cannot complete if the internet link is down.
**Not C:** A directory server outside the motel is beyond the LAN. A fresh reply from it still has to cross the failed internet connection.

## 4
The desk computer uses wired Ethernet to send a packet to the remote booking service through the office router. Which pair describes the first local handoff and the IP destination?
- A. Local handoff to the printer; IP destination is the router
- B. Local handoff to the router's MAC address; IP destination is the booking service
- C. Local handoff to the booking server's MAC address; IP destination is the office router
- D. Local handoff to the router's MAC address; IP destination is the desk computer

**Answer:** B
**Explanation:** The office router receives the local delivery because the service is on another network. The packet's destination IP still points to the remote service.
**Not A:** The printer is not the next hop for a remote booking service. The IP destination is the remote service, not the router.
**Not C:** The booking server's MAC address is not used on the motel LAN. Local delivery goes to the router, and the IP destination stays the remote service.
**Not D:** The desk computer is the sender. The packet's IP destination is the booking service, not the computer that sent it.
