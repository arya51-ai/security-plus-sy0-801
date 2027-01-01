# Practice: AAA

## 1
A login form accepts a username before checking any proof. Which step just occurred?
- A. Authorization
- B. Accounting
- C. Identification
- D. Key escrow

**Answer:** C
**Explanation:** Identification is the claim of identity. Authentication is proving the claim.
**Not A:** Authorization decides what a proven user may do. Entering a username only claims an identity.
**Not B:** Accounting records activity after access. The form has not even checked proof yet.
**Not D:** Key escrow is custody of decryption keys. It is unrelated to typing a username on a login form.

## 2
Why put shipping permissions on a Shipping and Receiving group instead of on each user?
- A. Groups remove the need for users to authenticate
- B. Group rights scale and make later audits easier
- C. Groups encrypt the shipping database files
- D. Groups replace the company certificate authority

**Answer:** B
**Explanation:** Per-user permission lists do not scale. Attach rights to the group, then add users to the group.
**Not A:** Users still authenticate. Groups decide authorization after identity is proven.
**Not C:** Groups assign permissions. They do not encrypt the shipping database.
**Not D:** A certificate authority issues certificates. Groups are an access-control tool, not a PKI service.
