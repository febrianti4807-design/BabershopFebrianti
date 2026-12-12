
// =====================================
// BARBERSPACE - JAVASCRIPT
// =====================================

// 1. NAVIGASI MENU RESPONSIVE
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}

// Menutup menu setelah link diklik
if (navLinks) {
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}

// 2. FILTER LAYANAN MENGGUNAKAN JQUERY
$(document).ready(function () {

    $(".filter-btn").click(function () {

        let category = $(this).data("filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
            $(".filter-item").fadeIn(300);
        } else {
            $(".filter-item").hide();

            $('.filter-item[data-category="' + category + '"]')
                .fadeIn(300);
        }
    });

});

// 3. MENGATUR TANGGAL BOOKING
const tanggalInput = document.getElementById("tanggal");

if (tanggalInput) {
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    tanggalInput.min = localToday;
}

// 4. VALIDASI DAN PENYIMPANAN FORM BOOKING
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const telepon = document.getElementById("telepon").value.trim();
        const layanan = document.getElementById("layanan").value;
        const tanggal = document.getElementById("tanggal").value;
        const waktu = document.getElementById("waktu").value;
        const catatan = document.getElementById("catatan").value.trim();

        const message = document.getElementById("bookingMessage");

        // Validasi nama
        if (nama.length < 3) {
            tampilkanPesan("Nama harus minimal 3 karakter.", false);
            return;
        }

        // Validasi nomor telepon
        if (!/^[0-9]{10,15}$/.test(telepon)) {
            tampilkanPesan("Nomor telepon harus berisi 10-15 angka.", false);
            return;
        }

        // Validasi pilihan
        if (!layanan || !tanggal || !waktu) {
            tampilkanPesan("Mohon lengkapi semua data booking.", false);
            return;
        }

        // Validasi tanggal
        if (tanggal < tanggalInput.min) {
            tampilkanPesan("Tanggal booking tidak boleh di masa lalu.", false);
            return;
        }

        // Membuat objek booking
        const dataBooking = {
            nama: nama,
            telepon: telepon,
            layanan: layanan,
            tanggal: tanggal,
            waktu: waktu,
            catatan: catatan,
            dibuat: new Date().toLocaleString("id-ID")
        };

        // Menyimpan data ke LocalStorage
        let daftarBooking = JSON.parse(
            localStorage.getItem("daftarBooking")
        ) || [];

        daftarBooking.push(dataBooking);

        localStorage.setItem(
            "daftarBooking",
            JSON.stringify(daftarBooking)
        );

        tampilkanPesan(
            "Booking berhasil disimpan! Terima kasih, " + nama + ".",
            true
        );

        bookingForm.reset();
        tanggalInput.min = new Date(
            Date.now() - new Date().getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
    });

    function tampilkanPesan(teks, berhasil) {

        const message = document.getElementById("bookingMessage");

        message.textContent = teks;

        message.className = berhasil
            ? "booking-message success"
            : "booking-message error";
    }
}

// 5. FUNGSI MENAMPILKAN JUMLAH BOOKING
function hitungTotalBooking() {

    const daftarBooking = JSON.parse(
        localStorage.getItem("daftarBooking")
    ) || [];

    return daftarBooking.length;
}

console.log("BARBERSPACE berhasil dijalankan!");
console.log("Total booking:", hitungTotalBooking());
