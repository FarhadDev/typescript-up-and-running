import { NationalPaymentInterface, processPayment } from "../NationalPG/PaymentLib";

class StripePaymentProvider implements NationalPaymentInterface {
    initiateTransaction(amount: number, fromAccount: string, toAccount: string): string {
        console.log(`Initiating Transaction of ${amount} from ${fromAccount} to ${toAccount}`);
        return `TXN-${Math.floor(Math.random() * 1000000)}`;
    }

    verifyTransaction(transactionId: string): boolean {
        console.log(`Verifying Transaction with Id: ${transactionId}`);
        return true;//simulating successful verification
    }

    isFraud(): boolean {
        console.log('Checking if the transaction is fraud');
        return true;//simulating a fraud transaction
    }
}

const stripePayment = new StripePaymentProvider();
processPayment(stripePayment, 1000, 'farhad26', 'cr7')//stripe using the gov lib and contract