// class Customer{
//     id: number;
//     name: string;
//     email: string;
//     shippingAddress: string;// địa chỉ giao hàng
//     constructor(id: number, name: string, email: string, shippingAddress: string){
//         this.id = id;
//         this.name = name;
//         this.email = email;
//         this.shippingAddress = shippingAddress;
//     }
//     getDetails():void{//Trả về chuỗi thông tin chi tiết của khách hàng
//         console.log(`===Khách hàng===`);
//         console.log(`ID: ${this.id} |Tên: ${this.name} | Email: ${this.email} | Địa chỉ giao hàng: ${this.shippingAddress}`);   
//     };
// }

// abstract class Product{
//     id: number;
//     name: string;
//     price: number;// giá
//     stock: number;// số lượng tồn kho
//     constructor(id: number, name: string, price: number, stock: number){
//         this.id = id;
//         this.name = name;
//         this.price = price;
//         this.stock = stock;
//     }
//     sell(quantity: number){//Giảm số lượng tồn kho khi bán
//         if(quantity > this.stock){
//             console.log(`Số lượng trong kho không đủ`);
//         }else{
//             this.stock -= quantity;
//         }
//     };
//     restock(quantity: number){//Tăng số lượng tồn kho khi nhập hàng
//         this.stock += quantity;
//     };
//     getProductInfo(): string{//Trả về thông tin đặc thù của sản phẩm
//         return `Id: ${this.id} | Sản phẩm: ${this.name} | Giá: ${this.price} | Số lượng trong kho: ${this.stock}`;
//     }
//     abstract getShippingCost(distance: number): number;//Tính toán chi phí vận chuyển

//     abstract getCategory(): string;//Trả về danh mục của sản phẩm

// }

// class ElectronicsProduct extends Product{
//     warrantyPeriod: number; //thời gian bảo hành, tính theo tháng
//     constructor(id: number, name: string, price: number, stock: number, warrantyPeriod: number){
//         super(id, name, price, stock);
//         this.warrantyPeriod = warrantyPeriod;
//     }
//     getShippingCost(distance: number): number {
//         return 50000;
//     }
//     getCategory(): string{
//         return`Đồ điện tử\nID: ${this.id} | Tên: ${this.name} | Giá: ${this.price} | Số lượng: ${this.stock} | Thời gian bảo hành(tháng): ${this.warrantyPeriod}`;
//     }
// }

// class ClothingProduct extends Product{
//     size: string; //kích cỡ
//     color: string; // màu sắc
//     constructor(id: number, name: string, price: number, stock: number, size: string, color: string){
//         super(id, name, price, stock);
//         this.size = size;
//         this.color = color;
//     }
//     getShippingCost(distance: number): number {
//         return 25000;
//     }
//     getCategory(): string{
//         return`Quần áo\nID: ${this.id} | Tên: ${this.name} | Giá: ${this.price} | Số lượng: ${this.stock} | Kích thước: ${this.size} | Màu sắc: ${this.color}`;
//     }
// }

// class Order{
//     orderId: number;
//     customer: Customer;
//     products: { product: Product, quantity: number }[];
//     totalAmount: number;
//     constructor(orderId: number, customer: Customer, totalAmount: number){
//         this.orderId = orderId;
//         this.customer = customer;
//         this.products = [];
//         this.totalAmount = totalAmount;
//     }
//     getDetails(){//Trả về thông tin chi tiết của đơn hàng, bao gồm danh sách sản phẩm
//         console.log(`===Đơn hàng===`);
//         console.log(`Mã đơn hàng: ${this.orderId} | Khách hàng ${this.customer}`);
//         this.products.forEach(p=>{
//             console.log(`-${p.product.name} x ${p.quantity} = ${p.product.price * p.quantity}`);
            
//         });
//         console.log(`Tổng tiền: ${this.totalAmount}`);
        
//     };
// }

// class Store{
//     products: Product[]; // Danh sách tất cả sản phẩm.
//     customers: Customer[];//Danh sách tất cả khách hàng
//     orders: Order[] //Danh sách các đơn hàng đã tạo
//     constructor(){
//         this.products = [];
//         this.customers = [];
//         this.orders = [];
//     }
//     addProduct(product: Product): void{//Thêm một sản phẩm mới vào cửa hàng.
//         this.products.push(product);
//     };

//     addCustomer(name: string, email: string, address: string) : void{//thêm một khách hàng mới
//         let idMaxCustomer=0;
//         for(let i=0; i<this.customers.length; i++){
//             if(this.customers[i].id > idMaxCustomer){
//                 idMaxCustomer = this.customers[i].id;
//             }
//         }
//         const newCustomer = new Customer(idMaxCustomer+1, name, email, address)
//         this.customers.push(newCustomer);
//     };

//     createOrder(customerId: number, productQuantities: { productId: number, quantity: number }[]): Order | null{ //Tạo đơn hàng mới cho khách hàng.
//         const customer = this.customers.find(c => c.id === customerId);
//         if (!customer) {
//             console.log(`Không tìm thấy khách hàng với ID: ${customerId}`);
//             return null;
//         }

//         let totalAmount = 0;
//         let productsInOrder: { product: Product, quantity: number }[] = [];

//         for (let pq of productQuantities) {
//             let product = this.products.find(p => p.id === pq.productId);
//             if (!product) {
//                 console.log(`Sản phẩm với ID ${pq.productId} không tồn tại`);
//                 return null;
//             }

//             if (pq.quantity > product.stock) {
//                 console.log(`Sản phẩm "${product.name}" không đủ hàng. Có sẵn: ${product.stock}`);
//                 return null;
//             }

//             totalAmount += product.price * pq.quantity;
//             productsInOrder.push({ product: product, quantity: pq.quantity });
//         }

//         const orderId = this.orders.length + 1;
//         const newOrder = new Order(orderId, customer, totalAmount);
//         newOrder.products = productsInOrder;

//         for (let item of productsInOrder) {
//             item.product.sell(item.quantity);
//         }

//         this.orders.push(newOrder);
//         return newOrder;
//     };

//     cancelOrder(orderId: number): void{//Hủy một đơn hàng và hoàn trả số lượng sản phẩm về kho
//         const index = this.orders.findIndex(o => o.orderId === orderId);
//         if (index === -1) {
//             console.log(`Không tìm thấy đơn hàng với ID: ${orderId}`);
//             return;
//         }

//         const order = this.orders[index];
//         for (let item of order.products) {
//             item.product.restock(item.quantity);
//         }

//         this.orders.splice(index, 1);
//         console.log(`Đơn hàng ${orderId} đã được hủy.`);
//     };

//     listAvailableProducts(): void{//Hiển thị danh sách các sản phẩm còn hàng (stock > 0) (sử dụng filter)
//         const availableProducts = this.products.filter(p => p.stock > 0);
//         availableProducts.forEach(p => console.log(p.getProductInfo()));
//     };

//     listCustomerOrders(customerId: number): void{//Hiển thị các đơn hàng của một khách hàng (sử dụng filter).
//         const customer = this.customers.find(c => c.id === customerId);
//         if (!customer) {
//             console.log(`Không tìm thấy khách hàng với ID: ${customerId}`);
//             return;
//         }

//         const orders = this.orders.filter(o => o.customer.id === customer.id);
//         if (orders.length === 0) {
//             console.log(`Khách hàng chưa có đơn hàng nào.`);
//             return;
//         }

//         orders.forEach(o => o.getDetails());
//     };

//     calculateTotalRevenue(): number{ //Tính tổng doanh thu từ tất cả các đơn hàng (sử dụng reduce)
//         return this.orders.reduce((sum, order) => sum + order.totalAmount, 0);
//     };

//     countProductsByCategory(): void{//Đếm số lượng sản phẩm thuộc mỗi danh mục (sử dụng reduce hoặc map)
//         const categoryCounts: { [key: string]: number } = {};

//         for (let product of this.products) {
//             const category = product instanceof ElectronicsProduct ? 'Đồ điện tử' :
//                             product instanceof ClothingProduct ? 'Quần áo' : 'Khác';
//             if (!categoryCounts[category]) {
//                 categoryCounts[category] = 0;
//             }
//             categoryCounts[category]++;
//         }

//         console.log("Thống kê sản phẩm theo danh mục:");
//         for (let cat in categoryCounts) {
//             console.log(`${cat}: ${categoryCounts[cat]} sản phẩm`);
//         }
//     };

//     updateProductStock(productId: number, newStock: number): void{// Cập nhật số lượng tồn kho của một sản phẩm (sử dụng findIndex)
//         const index = this.products.findIndex(p => p.id === productId);
//         if (index === -1) {
//             console.log(`Không tìm thấy sản phẩm với ID: ${productId}`);
//             return;
//         }
//         this.products[index].stock = newStock;
//         console.log(`Đã cập nhật tồn kho cho sản phẩm ${this.products[index].name}`);
//     };
// }

// function findById<T extends { id: number }>(list: T[], id: number): T | null {
//     const result = list.find(item => item.id === id);
//     return result || null;
// }


// let choice: number;
// const store = new Store();
// do {
//     console.log(`========================================MENU QUAN LY CUA HANG========================================`);
//     console.log(`1. Thêm khách hàng mới`);
//     console.log(`2. Thêm sản phẩm mới (cho chọn loại: Đồ điện tử, Quần áo)`);
//     console.log(`3. Tạo đơn hàng mới (chọn khách hàng, chọn các sản phẩm và số lượng)`);
//     console.log(`4. Hủy đơn hàng (hoàn trả số lượng sản phẩm về kho)`);
//     console.log(`5. Hiển thị danh sách sản phẩm còn hàng trong kho (sử dụng filter)`);
//     console.log(`6. Hiển thị danh sách đơn hàng của một khách hàng (sử dụng filter)`);
//     console.log(`7. Tính và hiển thị tổng doanh thu của cửa hàng (sử dụng reduce)`);
//     console.log(`8. Thống kê sản phẩm theo danh mục (sử dụng reduce hoặc map)`);
//     console.log(`9. Cập nhật tồn kho cho một sản phẩm (sử dụng findIndex)`);
//     console.log(`10. Tìm kiếm và hiển thị thông tin bằng ID (sử dụng hàm generic, cho phép tìm Customer hoặc Product)`);
//     console.log(`11. Xem thông tin chi tiết (bảo hành/size, màu) của một sản phẩm (sử dụng find)`);
//     console.log(`12. Thoát chương trình`);
//     console.log(`=====================================================================================================`);
//     choice = parseInt(prompt(`Nhập lựa chọn của bạn: `));
    
//     switch(choice){
//         case 1:
//             const name = prompt("Nhập tên khách hàng: ");
//             const email = prompt("Nhập email: ");
//             const address = prompt("Nhập địa chỉ giao hàng: ");
//             store.addCustomer(name, email, address);
//             break;
//         case 2:
//             const type = prompt("Chọn loại sản phẩm (1: Đồ điện tử, 2: Quần áo): ");
//             const id = store.products.length + 1;
//             const productName = prompt("Tên sản phẩm: ");
//             const price = parseFloat(prompt("Giá: "));
//             const stock = parseInt(prompt("Tồn kho: "));

//             if (type === "1") {
//                 const warranty = parseInt(prompt("Thời gian bảo hành (tháng): "));
//                 store.addProduct(new ElectronicsProduct(id, productName, price, stock, warranty));
//             } else {
//                 const size = prompt("Kích cỡ: ");
//                 const color = prompt("Màu sắc: ");
//                 store.addProduct(new ClothingProduct(id, productName, price, stock, size, color));
//             }
//             break;
//         case 3:
//             const custId = parseInt(prompt("Nhập ID khách hàng: "));
//             const numProducts = parseInt(prompt("Số lượng loại sản phẩm trong đơn: "));
//             let productQuantities = [];
//             for (let i = 0; i < numProducts; i++) {
//                 const pid = parseInt(prompt(`ID sản phẩm ${i+1}: `));
//                 const qty = parseInt(prompt(`Số lượng: `));
//                 productQuantities.push({ productId: pid, quantity: qty });
//             }
//             const order = store.createOrder(custId, productQuantities);
//             if (order) {
//                 console.log("Tạo đơn hàng thành công:");
//                 order.getDetails();
//             }
//             break;
//         case 4:
//             const oid = parseInt(prompt("Nhập ID đơn hàng cần hủy: "));
//             store.cancelOrder(oid);
//             break;
//         case 5:
//             store.listAvailableProducts();
//             break;
//         case 6:
//             const customerId = parseInt(prompt("Nhập ID khách hàng: "));
//             store.listCustomerOrders(customerId);
//             break;
//         case 7:
//             console.log("Tổng doanh thu:", store.calculateTotalRevenue());
//             break;
//         case 8:
//             store.countProductsByCategory();
//             break;
//         case 9:
//             const pid = parseInt(prompt("Nhập ID sản phẩm cần cập nhật tồn kho: "));
//             const newStock = parseInt(prompt("Nhập số lượng mới: "));
//             store.updateProductStock(pid, newStock);
//             break;
//         case 10:
//             const searchType = prompt("Tìm kiếm gì? (1: Customer, 2: Product): ");
//             const searchId = parseInt(prompt("Nhập ID: "));
//             if (searchType === "1") {
//                 const customer = findById(store.customers, searchId);
//                 customer ? customer.getDetails() : console.log("Không tìm thấy khách hàng.");
//             } else {
//                 const product = findById(store.products, searchId);
//                 product ? console.log(product.getProductInfo()) : console.log("Không tìm thấy sản phẩm.");
//             }
//             break;
//         case 11:
//             const detailId = parseInt(prompt("Nhập ID sản phẩm cần xem chi tiết: "));
//             const detailProduct = store.products.find(p => p.id === detailId);
//             if (detailProduct) {
//                 console.log(detailProduct.getCategory());
//             } else {
//                 console.log("Không tìm thấy sản phẩm.");
//             }
//             break;
//         case 12:
//             console.log(`Thoát chương trình`);
            
//             break;
//         default:
//             console.log(`Lựa chọn không hợp lệ`);
//             break;
//     }
// } while (choice != 12);