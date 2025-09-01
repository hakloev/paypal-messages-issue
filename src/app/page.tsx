import {PayPalScript} from "@/app/_components/PayPalScript";
import {PayPalContainer} from "@/app/_components/PayPalContainer";

export default function Home() {
  return (
    <main>
      <section>
        <h1>{"<PayPalMessages /> issue"}</h1>
      </section>
      <section>
        <PayPalScript>
          <PayPalContainer />
        </PayPalScript>
      </section>
    </main>
  );
}
