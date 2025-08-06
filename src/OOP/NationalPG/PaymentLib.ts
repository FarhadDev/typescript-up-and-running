export interface NationalPaymentInterface {
    initiateTransaction(amount: number, fromAccount: string, toAccount: string): string;
    verifyTransaction(transactionId: string): boolean;
    isFraud(): boolean;
}

export function processPayment(
    paymentProvider: NationalPaymentInterface,//polymorphic
    amount: number,
    fromAccount: string,
    toAccount: string
) {
    console.log('Gov system: Start processing payment');
    const transactionId = paymentProvider.initiateTransaction(amount, fromAccount, toAccount);
    console.log(`Transaction Initiated, Transaction Id: ${transactionId}`);
    const isVerified = paymentProvider.verifyTransaction(transactionId);

    if (isVerified) {
        console.log('Gov system. Payment verified sucessfully');
    } else {
        console.log('Gov system. Payment verification failed');
    }
}

//here, payment provider is the comsumer
//gov or the lib himself initialte the payment process
//not the payment providers