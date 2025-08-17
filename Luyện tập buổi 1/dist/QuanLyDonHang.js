var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Customer = /** @class */ (function () {
    function Customer(id, name, email, shippingAddress) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.shippingAddress = shippingAddress;
    }
    Customer.prototype.getDetails = function () {
        console.log("===Kh\u00E1ch h\u00E0ng===");
        console.log("ID: ".concat(this.id, " |T\u00EAn: ").concat(this.name, " | Email: ").concat(this.email, " | \u0110\u1ECBa ch\u1EC9 giao h\u00E0ng: ").concat(this.shippingAddress));
    };
    ;
    return Customer;
}());
var Product = /** @class */ (function () {
    function Product(id, name, price, stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
    Product.prototype.sell = function (quantity) {
        if (quantity > this.stock) {
            console.log("S\u1ED1 l\u01B0\u1EE3ng trong kho kh\u00F4ng \u0111\u1EE7");
        }
        else {
            this.stock -= quantity;
        }
    };
    ;
    Product.prototype.restock = function (quantity) {
        this.stock += quantity;
    };
    ;
    Product.prototype.getProductInfo = function () {
        return "Id: ".concat(this.id, " | S\u1EA3n ph\u1EA9m: ").concat(this.name, " | Gi\u00E1: ").concat(this.price, " | S\u1ED1 l\u01B0\u1EE3ng trong kho: ").concat(this.stock);
    };
    return Product;
}());
var ElectronicsProduct = /** @class */ (function (_super) {
    __extends(ElectronicsProduct, _super);
    function ElectronicsProduct(id, name, price, stock, warrantyPeriod) {
        var _this = _super.call(this, id, name, price, stock) || this;
        _this.warrantyPeriod = warrantyPeriod;
        return _this;
    }
    ElectronicsProduct.prototype.getShippingCost = function (distance) {
        return 50000;
    };
    ElectronicsProduct.prototype.getCategory = function () {
        return "\u0110\u1ED3 \u0111i\u1EC7n t\u1EED\nID: ".concat(this.id, " | T\u00EAn: ").concat(this.name, " | Gi\u00E1: ").concat(this.price, " | S\u1ED1 l\u01B0\u1EE3ng: ").concat(this.stock, " | Th\u1EDDi gian b\u1EA3o h\u00E0nh(th\u00E1ng): ").concat(this.warrantyPeriod);
    };
    return ElectronicsProduct;
}(Product));
var ClothingProduct = /** @class */ (function (_super) {
    __extends(ClothingProduct, _super);
    function ClothingProduct(id, name, price, stock, size, color) {
        var _this = _super.call(this, id, name, price, stock) || this;
        _this.size = size;
        _this.color = color;
        return _this;
    }
    ClothingProduct.prototype.getShippingCost = function (distance) {
        return 25000;
    };
    ClothingProduct.prototype.getCategory = function () {
        return "Qu\u1EA7n \u00E1o\nID: ".concat(this.id, " | T\u00EAn: ").concat(this.name, " | Gi\u00E1: ").concat(this.price, " | S\u1ED1 l\u01B0\u1EE3ng: ").concat(this.stock, " | K\u00EDch th\u01B0\u1EDBc: ").concat(this.size, " | M\u00E0u s\u1EAFc: ").concat(this.color);
    };
    return ClothingProduct;
}(Product));
var Order = /** @class */ (function () {
    function Order(orderId, customer, totalAmount) {
        this.orderId = orderId;
        this.customer = customer;
        this.products = [];
        this.totalAmount = totalAmount;
    }
    Order.prototype.getDetails = function () {
        console.log("===\u0110\u01A1n h\u00E0ng===");
        console.log("M\u00E3 \u0111\u01A1n h\u00E0ng: ".concat(this.orderId, " | Kh\u00E1ch h\u00E0ng ").concat(this.customer));
        this.products.forEach(function (p) {
            console.log("-".concat(p.product.name, " x ").concat(p.quantity, " = ").concat(p.product.price * p.quantity));
        });
        console.log("T\u1ED5ng ti\u1EC1n: ".concat(this.totalAmount));
    };
    ;
    return Order;
}());
var Store = /** @class */ (function () {
    function Store() {
        this.products = [];
        this.customers = [];
        this.orders = [];
    }
    Store.prototype.addProduct = function (product) {
        this.products.push(product);
    };
    ;
    Store.prototype.addCustomer = function (name, email, address) {
        var idMaxCustomer = 0;
        for (var i = 0; i < this.customers.length; i++) {
            if (this.customers[i].id > idMaxCustomer) {
                idMaxCustomer = this.customers[i].id;
            }
        }
        var newCustomer = new Customer(idMaxCustomer + 1, name, email, address);
        this.customers.push(newCustomer);
    };
    ;
    Store.prototype.createOrder = function (customerId, productQuantities) {
        var customer = this.customers.find(function (c) { return c.id === customerId; });
        if (!customer) {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y kh\u00E1ch h\u00E0ng v\u1EDBi ID: ".concat(customerId));
            return null;
        }
        var totalAmount = 0;
        var productsInOrder = [];
        var _loop_2 = function (pq) {
            var product = this_1.products.find(function (p) { return p.id === pq.productId; });
            if (!product) {
                console.log("S\u1EA3n ph\u1EA9m v\u1EDBi ID ".concat(pq.productId, " kh\u00F4ng t\u1ED3n t\u1EA1i"));
                return { value: null };
            }
            if (pq.quantity > product.stock) {
                console.log("S\u1EA3n ph\u1EA9m \"".concat(product.name, "\" kh\u00F4ng \u0111\u1EE7 h\u00E0ng. C\u00F3 s\u1EB5n: ").concat(product.stock));
                return { value: null };
            }
            totalAmount += product.price * pq.quantity;
            productsInOrder.push({ product: product, quantity: pq.quantity });
        };
        var this_1 = this;
        for (var _i = 0, productQuantities_1 = productQuantities; _i < productQuantities_1.length; _i++) {
            var pq = productQuantities_1[_i];
            var state_1 = _loop_2(pq);
            if (typeof state_1 === "object")
                return state_1.value;
        }
        var orderId = this.orders.length + 1;
        var newOrder = new Order(orderId, customer.name, totalAmount);
        newOrder.products = productsInOrder;
        for (var _a = 0, productsInOrder_1 = productsInOrder; _a < productsInOrder_1.length; _a++) {
            var item = productsInOrder_1[_a];
            item.product.sell(item.quantity);
        }
        this.orders.push(newOrder);
        return newOrder;
    };
    ;
    Store.prototype.cancelOrder = function (orderId) {
        var index = this.orders.findIndex(function (o) { return o.orderId === orderId; });
        if (index === -1) {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y \u0111\u01A1n h\u00E0ng v\u1EDBi ID: ".concat(orderId));
            return;
        }
        var order = this.orders[index];
        for (var _i = 0, _a = order.products; _i < _a.length; _i++) {
            var item = _a[_i];
            item.product.restock(item.quantity);
        }
        this.orders.splice(index, 1);
        console.log("\u0110\u01A1n h\u00E0ng ".concat(orderId, " \u0111\u00E3 \u0111\u01B0\u1EE3c h\u1EE7y."));
    };
    ;
    Store.prototype.listAvailableProducts = function () {
        var availableProducts = this.products.filter(function (p) { return p.stock > 0; });
        availableProducts.forEach(function (p) { return console.log(p.getProductInfo()); });
    };
    ;
    Store.prototype.listCustomerOrders = function (customerId) {
        var customer = this.customers.find(function (c) { return c.id === customerId; });
        if (!customer) {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y kh\u00E1ch h\u00E0ng v\u1EDBi ID: ".concat(customerId));
            return;
        }
        var orders = this.orders.filter(function (o) { return o.customer === customer.name; });
        if (orders.length === 0) {
            console.log("Kh\u00E1ch h\u00E0ng ch\u01B0a c\u00F3 \u0111\u01A1n h\u00E0ng n\u00E0o.");
            return;
        }
        orders.forEach(function (o) { return o.getDetails(); });
    };
    ;
    Store.prototype.calculateTotalRevenue = function () {
        return this.orders.reduce(function (sum, order) { return sum + order.totalAmount; }, 0);
    };
    ;
    Store.prototype.countProductsByCategory = function () {
        var categoryCounts = {};
        for (var _i = 0, _a = this.products; _i < _a.length; _i++) {
            var product = _a[_i];
            var category = product instanceof ElectronicsProduct ? 'Đồ điện tử' :
                product instanceof ClothingProduct ? 'Quần áo' : 'Khác';
            if (!categoryCounts[category]) {
                categoryCounts[category] = 0;
            }
            categoryCounts[category]++;
        }
        console.log("Thống kê sản phẩm theo danh mục:");
        for (var cat in categoryCounts) {
            console.log("".concat(cat, ": ").concat(categoryCounts[cat], " s\u1EA3n ph\u1EA9m"));
        }
    };
    ;
    Store.prototype.updateProductStock = function (productId, newStock) {
        var index = this.products.findIndex(function (p) { return p.id === productId; });
        if (index === -1) {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u1EA3n ph\u1EA9m v\u1EDBi ID: ".concat(productId));
            return;
        }
        this.products[index].stock = newStock;
        console.log("\u0110\u00E3 c\u1EADp nh\u1EADt t\u1ED3n kho cho s\u1EA3n ph\u1EA9m ".concat(this.products[index].name));
    };
    ;
    return Store;
}());
function findById(list, id) {
    var result = list.find(function (item) { return item.id === id; });
    return result || null;
}
var choice;
var store = new Store();
var _loop_1 = function () {
    console.log("========================================MENU QUAN LY CUA HANG========================================");
    console.log("1. Th\u00EAm kh\u00E1ch h\u00E0ng m\u1EDBi");
    console.log("2. Th\u00EAm s\u1EA3n ph\u1EA9m m\u1EDBi (cho ch\u1ECDn lo\u1EA1i: \u0110\u1ED3 \u0111i\u1EC7n t\u1EED, Qu\u1EA7n \u00E1o)");
    console.log("3. T\u1EA1o \u0111\u01A1n h\u00E0ng m\u1EDBi (ch\u1ECDn kh\u00E1ch h\u00E0ng, ch\u1ECDn c\u00E1c s\u1EA3n ph\u1EA9m v\u00E0 s\u1ED1 l\u01B0\u1EE3ng)");
    console.log("4. H\u1EE7y \u0111\u01A1n h\u00E0ng (ho\u00E0n tr\u1EA3 s\u1ED1 l\u01B0\u1EE3ng s\u1EA3n ph\u1EA9m v\u1EC1 kho)");
    console.log("5. Hi\u1EC3n th\u1ECB danh s\u00E1ch s\u1EA3n ph\u1EA9m c\u00F2n h\u00E0ng trong kho (s\u1EED d\u1EE5ng filter)");
    console.log("6. Hi\u1EC3n th\u1ECB danh s\u00E1ch \u0111\u01A1n h\u00E0ng c\u1EE7a m\u1ED9t kh\u00E1ch h\u00E0ng (s\u1EED d\u1EE5ng filter)");
    console.log("7. T\u00EDnh v\u00E0 hi\u1EC3n th\u1ECB t\u1ED5ng doanh thu c\u1EE7a c\u1EEDa h\u00E0ng (s\u1EED d\u1EE5ng reduce)");
    console.log("8. Th\u1ED1ng k\u00EA s\u1EA3n ph\u1EA9m theo danh m\u1EE5c (s\u1EED d\u1EE5ng reduce ho\u1EB7c map)");
    console.log("9. C\u1EADp nh\u1EADt t\u1ED3n kho cho m\u1ED9t s\u1EA3n ph\u1EA9m (s\u1EED d\u1EE5ng findIndex)");
    console.log("10. T\u00ECm ki\u1EBFm v\u00E0 hi\u1EC3n th\u1ECB th\u00F4ng tin b\u1EB1ng ID (s\u1EED d\u1EE5ng h\u00E0m generic, cho ph\u00E9p t\u00ECm Customer ho\u1EB7c Product)");
    console.log("11. Xem th\u00F4ng tin chi ti\u1EBFt (b\u1EA3o h\u00E0nh/size, m\u00E0u) c\u1EE7a m\u1ED9t s\u1EA3n ph\u1EA9m (s\u1EED d\u1EE5ng find)");
    console.log("12. Tho\u00E1t ch\u01B0\u01A1ng tr\u00ECnh");
    console.log("=====================================================================================================");
    choice = prompt("Nh\u1EADp l\u1EF1a ch\u1ECDn c\u1EE7a b\u1EA1n: ");
    switch (choice) {
        case 1:
            var name_1 = prompt("Nhập tên khách hàng: ");
            var email = prompt("Nhập email: ");
            var address = prompt("Nhập địa chỉ giao hàng: ");
            store.addCustomer(name_1, email, address);
            break;
        case 2:
            var type = prompt("Chọn loại sản phẩm (1: Đồ điện tử, 2: Quần áo): ");
            var id = store.products.length + 1;
            var productName = prompt("Tên sản phẩm: ");
            var price = parseFloat(prompt("Giá: "));
            var stock = parseInt(prompt("Tồn kho: "));
            if (type === "1") {
                var warranty = parseInt(prompt("Thời gian bảo hành (tháng): "));
                store.addProduct(new ElectronicsProduct(id, productName, price, stock, warranty));
            }
            else {
                var size = prompt("Kích cỡ: ");
                var color = prompt("Màu sắc: ");
                store.addProduct(new ClothingProduct(id, productName, price, stock, size, color));
            }
            break;
        case 3:
            var custId = parseInt(prompt("Nhập ID khách hàng: "));
            var numProducts = parseInt(prompt("Số lượng loại sản phẩm trong đơn: "));
            var productQuantities = [];
            for (var i = 0; i < numProducts; i++) {
                var pid_1 = parseInt(prompt("ID s\u1EA3n ph\u1EA9m ".concat(i + 1, ": ")));
                var qty = parseInt(prompt("S\u1ED1 l\u01B0\u1EE3ng: "));
                productQuantities.push({ productId: pid_1, quantity: qty });
            }
            var order = store.createOrder(custId, productQuantities);
            if (order) {
                console.log("Tạo đơn hàng thành công:");
                order.getDetails();
            }
            break;
        case 4:
            var oid = parseInt(prompt("Nhập ID đơn hàng cần hủy: "));
            store.cancelOrder(oid);
            break;
        case 5:
            store.listAvailableProducts();
            break;
        case 6:
            var customerId = parseInt(prompt("Nhập ID khách hàng: "));
            store.listCustomerOrders(customerId);
            break;
        case 7:
            console.log("Tổng doanh thu:", store.calculateTotalRevenue());
            break;
        case 8:
            store.countProductsByCategory();
            break;
        case 9:
            var pid = parseInt(prompt("Nhập ID sản phẩm cần cập nhật tồn kho: "));
            var newStock = parseInt(prompt("Nhập số lượng mới: "));
            store.updateProductStock(pid, newStock);
            break;
        case 10:
            var searchType = prompt("Tìm kiếm gì? (1: Customer, 2: Product): ");
            var searchId = parseInt(prompt("Nhập ID: "));
            if (searchType === "1") {
                var customer = findById(store.customers, searchId);
                customer ? customer.getDetails() : console.log("Không tìm thấy khách hàng.");
            }
            else {
                var product = findById(store.products, searchId);
                product ? console.log(product.getProductInfo()) : console.log("Không tìm thấy sản phẩm.");
            }
            break;
        case 11:
            var detailId_1 = parseInt(prompt("Nhập ID sản phẩm cần xem chi tiết: "));
            var detailProduct = store.products.find(function (p) { return p.id === detailId_1; });
            if (detailProduct) {
                console.log(detailProduct.getCategory());
            }
            else {
                console.log("Không tìm thấy sản phẩm.");
            }
            break;
        case 12:
            console.log("Tho\u00E1t ch\u01B0\u01A1ng tr\u00ECnh");
            break;
        default:
            console.log("L\u1EF1a ch\u1ECDn kh\u00F4ng h\u1EE3p l\u1EC7");
            break;
    }
};
do {
    _loop_1();
} while (choice != 12);
