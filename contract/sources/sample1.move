module dhanesh::NFTSubscription {
    use aptos_framework::signer;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::AptosCoin;

    /// Struct representing an NFT subscription service
    struct NFTService has store, key {
        subscription_fee: u64,    // Monthly subscription fee in APT
        total_revenue: u64,       // Total revenue collected
        active_subscribers: u64,  // Number of active subscribers
    }

    /// Struct representing user's subscription
    struct Subscription has store, key {
        expiry_timestamp: u64,    // When subscription expires
        access_granted: bool,     // NFT access status
    }

    /// Function to create NFT subscription service
    public fun create_nft_service(creator: &signer, monthly_fee: u64) {
        let service = NFTService {
            subscription_fee: monthly_fee,
            total_revenue: 0,
            active_subscribers: 0,
        };
        move_to(creator, service);
    }

    /// Function to subscribe and get NFT access
    public fun subscribe_for_nft_access(
        subscriber: &signer, 
        service_owner: address, 
        payment: u64
    ) acquires NFTService {
        let service = borrow_global_mut<NFTService>(service_owner);
        
        // Transfer payment from subscriber to service owner
        let subscription_payment = coin::withdraw<AptosCoin>(subscriber, payment);
        coin::deposit<AptosCoin>(service_owner, subscription_payment);
        
        // Create subscription with 30-day access (2592000 seconds)
        let user_subscription = Subscription {
            expiry_timestamp: 2592000, // 30 days from now
            access_granted: true,
        };
        
        // Update service statistics
        service.total_revenue = service.total_revenue + payment;
        service.active_subscribers = service.active_subscribers + 1;
        
        move_to(subscriber, user_subscription);
    }
}