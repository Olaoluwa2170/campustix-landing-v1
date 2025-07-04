import axios from "axios";

export const handleCheckout = async ({
    email,
    checkoutPrice,
    numberOfTickets,
    setisLoadingCheckout,
}: {
    email: string;
    checkoutPrice: number | undefined;
    numberOfTickets: number;
    setisLoadingCheckout: (value: boolean) => void;
}) => {
    try {
      const response = await axios.post(
        "https://api.paystack.co/transaction/initialize",
        {
          email: email,
          amount: checkoutPrice ?? 0 * 100 * numberOfTickets,
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.VITE_PAYSTACK_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        },
      );
      setisLoadingCheckout(true);
      window.open(response.data.data.authorization_url, "_blank");
      console.log(response);
      setisLoadingCheckout(false);
      // setDialog(false);
    } catch (error) {
    //   console.log(error);
      setisLoadingCheckout(false);
    }
  };

