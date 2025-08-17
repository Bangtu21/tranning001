abstract class Movie {
    id: number;
    title: string;
    genre: string;
    ticketPrice: number;
    isShowing: boolean;

    constructor(id: number, title: string, genre: string, ticketPrice: number) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = true;
    }

    startShow() {
        this.isShowing = true;
    }

    stopShow() {
        this.isShowing = false;
    }

    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
}

class ActionMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Hành động", ticketPrice);
    }

    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }

    getSpecialOffers(): string[] {
        return ["Miễn phí bắp rang", "Tặng poster"];
    }

    getMovieInfo(): string {
        return `Phim hành động: ${this.title}, Giá vé: ${this.ticketPrice}, Đang chiếu: ${this.isShowing}`;
    }
}

class ComedyMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Hài", ticketPrice);
    }

    calculateTicketCost(quantity: number): number {
        if (quantity > 4) {
            return this.ticketPrice * quantity * 0.9; // giảm 10%
        }
        return this.ticketPrice * quantity;
    }

    getSpecialOffers(): string[] {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }

    getMovieInfo(): string {
        return `Phim hài: ${this.title}, Giá vé: ${this.ticketPrice}, Đang chiếu: ${this.isShowing}`;
    }
}

class AnimationMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Hoạt hình", ticketPrice);
    }

    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity; // có thể mở rộng: giảm giá trẻ em
    }

    getSpecialOffers(): string[] {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }

    getMovieInfo(): string {
        return `Phim hoạt hình: ${this.title}, Giá vé: ${this.ticketPrice}, Đang chiếu: ${this.isShowing}`;
    }
}

class Audience {
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(id: number, name: string, email: string, phone: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    getDetails() {
        console.log(`Khán giả ID: ${this.id} | Tên: ${this.name} | Email: ${this.email} | SĐT: ${this.phone}`);
    }
}

class TicketBooking {
    bookingId: number;
    audience: Audience;
    movie: Movie;
    quantity: number;
    totalPrice: number;

    constructor(bookingId: number, audience: Audience, movie: Movie, quantity: number) {
        this.bookingId = bookingId;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }

    getDetails() {
        console.log(`=== Đặt vé ===`);
        console.log(`Mã đặt vé: ${this.bookingId} | Khán giả: ${this.audience.name} | Phim: ${this.movie.title}`);
        console.log(`Số lượng: ${this.quantity} | Tổng giá: ${this.totalPrice}`);
    }
}

class Cinema {
    movies: Movie[];
    audiences: Audience[];
    bookings: TicketBooking[];

    constructor() {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
    }

    addMovie(movie: Movie) {
        this.movies.push(movie);
    }

    addAudience(name: string, email: string, phone: string): Audience {
        let id = this.audiences.length + 1;
        let audience = new Audience(id, name, email, phone);
        this.audiences.push(audience);
        return audience;
    }

    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
        let audience = this.audiences.find(a => a.id === audienceId);
        let movie = this.movies.find(m => m.id === movieId);

        if (!audience) {
            console.log("Không tìm thấy khán giả!");
            return null;
        }
        if (!movie || !movie.isShowing) {
            console.log("Không tìm thấy phim hoặc phim đã ngừng chiếu!");
            return null;
        }

        let booking = new TicketBooking(this.bookings.length + 1, audience, movie, quantity);
        this.bookings.push(booking);
        return booking;
    }

    cancelMovie(movieId: number): void {
        let movie = this.movies.find(m => m.id === movieId);
        if (!movie) {
            console.log("Không tìm thấy phim!");
            return;
        }
        movie.stopShow();
        console.log(`Phim ${movie.title} đã ngừng chiếu.`);
    }

    listShowingMovies(): void {
        let showing = this.movies.filter(m => m.isShowing);
        showing.forEach(m => console.log(m.getMovieInfo()));
    }

    listAudienceBookings(audienceId: number): void {
        let audience = this.audiences.find(a => a.id === audienceId);
        if (!audience) {
            console.log("Không tìm thấy khán giả!");
            return;
        }
        let audienceBookings = this.bookings.filter(b => b.audience.id === audienceId);
        if (audienceBookings.length === 0) {
            console.log("Khán giả chưa có đặt vé nào.");
        } else {
            audienceBookings.forEach(b => b.getDetails());
        }
    }

    calculateTotalRevenue(): number {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }

    getMovieGenreCount(): void {
        let counts: { [key: string]: number } = {};
        this.movies.forEach(m => {
            counts[m.genre] = (counts[m.genre] || 0) + 1;
        });
        console.log("Thống kê số lượng phim theo thể loại:");
        for (let genre in counts) {
            console.log(`${genre}: ${counts[genre]} phim`);
        }
    }

    getMovieSpecialOffers(movieId: number): void {
        let movie = this.movies.find(m => m.id === movieId);
        if (!movie) {
            console.log("Không tìm thấy phim!");
            return;
        }
        console.log(`Ưu đãi cho phim ${movie.title}: ${movie.getSpecialOffers().join(", ")}`);
    }
}

// Generic find
function findById<T extends { id: number }>(list: T[], id: number): T | null {
    let result = list.find(item => item.id === id);
    return result || null;
}

// ================= MENU ===================
let choice: number;
const cinema = new Cinema();

do {
    console.log(`================= MENU QUẢN LÝ RẠP CHIẾU =================`);
    console.log(`1. Thêm khán giả mới`);
    console.log(`2. Thêm phim mới (1: Action, 2: Comedy, 3: Animation)`);
    console.log(`3. Đặt vé`);
    console.log(`4. Ngừng chiếu phim`);
    console.log(`5. Hiển thị phim đang chiếu`);
    console.log(`6. Hiển thị các đặt vé của một khán giả`);
    console.log(`7. Tính và hiển thị tổng doanh thu`);
    console.log(`8. Đếm số lượng phim theo thể loại`);
    console.log(`9. Tìm kiếm thông tin theo ID`);
    console.log(`10. Hiển thị ưu đãi của phim`);
    console.log(`11. Thoát`);
    console.log(`===========================================================`);

    choice = parseInt(prompt("Nhập lựa chọn: "));

    switch (choice) {
        case 1:
            const name = prompt("Nhập tên khán giả: ");
            const email = prompt("Nhập email: ");
            const phone = prompt("Nhập số điện thoại: ");
            cinema.addAudience(name, email, phone);
            break;
        case 2:
            const type = prompt("Chọn loại phim (1: Action, 2: Comedy, 3: Animation): ");
            const movieId = cinema.movies.length + 1;
            const title = prompt("Nhập tên phim: ");
            const price = parseFloat(prompt("Nhập giá vé: "));
            if (type === "1") cinema.addMovie(new ActionMovie(movieId, title, price));
            else if (type === "2") cinema.addMovie(new ComedyMovie(movieId, title, price));
            else cinema.addMovie(new AnimationMovie(movieId, title, price));
            break;
        case 3:
            const audienceId = parseInt(prompt("Nhập ID khán giả: "));
            const movId = parseInt(prompt("Nhập ID phim: "));
            const qty = parseInt(prompt("Nhập số lượng vé: "));
            let booking = cinema.bookTickets(audienceId, movId, qty);
            if (booking) booking.getDetails();
            break;
        case 4:
            const stopId = parseInt(prompt("Nhập ID phim cần ngừng chiếu: "));
            cinema.cancelMovie(stopId);
            break;
        case 5:
            cinema.listShowingMovies();
            break;
        case 6:
            const audId = parseInt(prompt("Nhập ID khán giả: "));
            cinema.listAudienceBookings(audId);
            break;
        case 7:
            console.log("Tổng doanh thu:", cinema.calculateTotalRevenue());
            break;
        case 8:
            cinema.getMovieGenreCount();
            break;
        case 9:
            const searchType = prompt("Tìm kiếm gì? (1: Audience, 2: Movie, 3: Booking): ");
            const searchId = parseInt(prompt("Nhập ID: "));
            if (searchType === "1") {
                const aud = findById(cinema.audiences, searchId);
                aud ? aud.getDetails() : console.log("Không tìm thấy khán giả.");
            } else if (searchType === "2") {
                const mov = findById(cinema.movies, searchId);
                mov ? console.log(mov.getMovieInfo()) : console.log("Không tìm thấy phim.");
            } else {
                const book = findById(cinema.bookings, searchId);
                book ? book.getDetails() : console.log("Không tìm thấy đặt vé.");
            }
            break;
        case 10:
            const offerId = parseInt(prompt("Nhập ID phim: "));
            cinema.getMovieSpecialOffers(offerId);
            break;
        case 11:
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
    }
} while (choice != 11);
