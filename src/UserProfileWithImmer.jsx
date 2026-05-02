import { useImmer } from "use-immer";

export default function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer(
    {
      name: "John Doe",
      email: "johndoe@hotmail.com",
      contactDetails: {
        phone: "123-123-2345",
        address: "Somewhere St, Seattle, WA, USA",
      },
      preferences: {
        newsletter: true,
        notifications: false,
      },
    },
    {
      name: "Uncle Roger",
      email: "uncleroger@gmail.com",
      contactDetails: {
        phone: "777-123-4850",
        address: "Somewhere St, Atlanta, GA, USA",
      },
      preferences: {
        newsletter: true,
        notifications: true,
      },
    },
    {
      name: "Jane Doe",
      email: "janedoe@hotmail.com",
      contactDetails: {
        phone: "123-234-2345",
        address: "Somewhere St, Los Angeles, CA, USA",
      },
      preferences: {
        newsletter: false,
        notifications: true,
      },
    },
  );

  // updateContactDetails
  // toggleNewsletterSubscription

  const updateContactDetails = (newPhone, newAddress) => {
    updateUserProfile((draft) => {
      draft.contactDetails.phone = newPhone;
      draft.contactDetails.address = newAddress;
    });
  };

  const toggleNewsletterSubscription = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  return (
    <div>
      <h3>Name: {userProfile.name} </h3>
      <h3>Email: {userProfile.email} </h3>

      <h3>Contact Details </h3>

      <p>Phone: </p>
      <input
        type="tel"
        pattern="[0-9\-]+"
        value={userProfile.contactDetails.phone}
        onChange={(e) => {
          updateContactDetails(
            e.target.value,
            userProfile.contactDetails.address,
          );
        }}
      />

      <p>Address: </p>
      <input
        type="text"
        value={userProfile.contactDetails.address}
        onChange={(e) => {
          updateContactDetails(
            userProfile.contactDetails.phone,
            e.target.value,
          );
        }}
      />

      <h3>Preferences </h3>
      <p>Subscribe to Newsletter: </p>
      <input
        type="checkbox"
        checked={userProfile.preferences.newsletter}
        onChange={toggleNewsletterSubscription}
      />

      <h2>Current User Profile</h2>

      <pre>{JSON.stringify(userProfile, null, 2)}</pre>
    </div>
  );
}
