# How does the laptop find the booking site?

Back at Pine Lake Motel, Maya has saved the new towel count for Room 12. Now she needs the latest arrival time. The laptop prints a fresh page on the office printer over Wi-Fi, but the booking site won't load.

**Predict:** If the printer works, does that prove the motel's internet connection works? Picture where each message has to travel before you decide.

## Draw the two trips

A **network** is a group of connected devices that can exchange data. Wi-Fi is one way to join one without a cable. In this example, the laptop and printer are on the same **local area network (LAN)**. The booking site is elsewhere.

```text
                     ┌→ office printer
laptop → office LAN ─┤
                     └→ router → internet → booking service
```

The **internet** connects many networks. A **router** forwards small bundles of data, called **packets**, between networks. The office router is the laptop's **default gateway**: the usual way out when a destination isn't local.

So the answer is **no**. The print job can stay inside the motel. It tells you something useful about the local connection, but nothing decisive about the rest of the trip.

## What address goes on the message?

Imagine sending a parcel to another town. The final address on the parcel is different from the person you hand it to at the post office. Computer networks also separate the destination from the next handoff.

1. **Internet Protocol (IP) address:** An address used to deliver packets across networks. The laptop might have `192.168.10.24`. This dotted form is IPv4. An outgoing packet also has a destination IP address.
2. **Media Access Control (MAC) address:** A label for a network connection, such as the laptop's Wi-Fi adapter, on its local link. For a wired Ethernet example, a computer sending traffic off the LAN addresses the local delivery to the router's network interface, while the IP destination is the remote service.

One device can have separate Wi-Fi and wired interfaces. A MAC address can change, and an IP address can be reassigned. Neither is proof that Maya is the person typing.

## Two questions that sound almost the same

When the desk laptop joins this network, it needs its **own** settings. Later, Maya enters `bookings.example` in her browser. It needs the **site's** address. Which question belongs to which step?

```text
"What address can I use here?"    → DHCP → 192.168.10.24
"Where is bookings.example?"      → DNS  → 203.0.113.20
```

These are example addresses, not a site to visit. A **protocol** is an agreed set of rules for exchanging messages.

- **Dynamic Host Configuration Protocol (DHCP)** gives the laptop network settings. At Pine Lake it lends the laptop an IP address for a limited time. That loan is a *lease*. Another day, the laptop might get a different address.
- **Domain Name System (DNS)** works like a directory. The browser needs an address for the site's name. A DNS lookup can return one or more addresses. A recent answer may be kept temporarily, or *cached*, so a fresh lookup isn't always needed.

## Predict the next clue

Maya's laptop has a current lease. The office printer still works. The browser reports **“couldn't find an address for bookings.example.”** Which job failed?

The message points to the **name lookup**. It doesn't tell you why. Maya may have mistyped the name, or the directory service may be unavailable. It doesn't say her laptop lacks its own address. That's the exam trap: both jobs involve IP addresses, but only one starts with a site name.

Now suppose the directory returns an address. Does that prove the booking service will answer? Think of finding a motel's number in a directory. You haven't called yet.

## Sources

- [RFC 4949, glossary entries](../../source-material/primer/rfc4949.txt): computer network, protocol, IP address and router.
- [RFC 1122, §§1.3.3 and 3.3.1](../../source-material/primer/rfc1122.txt) and [RFC 9724, §2.1](../../source-material/primer/rfc9724.txt): network interfaces, local delivery, gateways and MAC addresses.
- [RFC 2131, §1](../../source-material/primer/rfc2131.txt): dynamic address allocation.
- [RFC 1034, §§2.4 and 5.2.1](../../source-material/primer/rfc1034.txt) and [ICANN, recursive resolver caching paragraph](../../source-material/d2/icann-dns.txt): looking up names and reusing answers.
- [Security+ V8 objectives, acronyms and proposed equipment list](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt): network vocabulary and DHCP.

## Your turn

[Try four questions](../../practice-questions/start-02-network-addresses.md) · Next: [What happens when you open a web page?](start-03-web-requests.md)
