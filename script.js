/*
  PENGATURAN NOMOR WHATSAPP
  Isi dengan nomor milikmu. Format yang didukung:
  - 081234567890
  - 6281234567890
  - +62 812-3456-7890
  Angka 0 di depan akan otomatis diubah menjadi kode negara 62.
*/
const WHATSAPP_NUMBER = '082333464588';

function getWhatsAppNumber() {
  let number = String(WHATSAPP_NUMBER).replace(/\D/g, '');

  // Hilangkan awalan panggilan internasional 00, bila digunakan.
  if (number.startsWith('00')) {
    number = number.slice(2);
  }

  // Format lokal Indonesia 08... -> 628...
  if (number.startsWith('0')) {
    number = `62${number.slice(1)}`;
  } else if (number.startsWith('8')) {
    // Juga dukung 8... tanpa angka 0 atau kode negara.
    number = `62${number}`;
  }

  // Nomor internasional umumnya terdiri dari 10–15 digit.
  return /^\d{10,15}$/.test(number) ? number : null;
}

document.addEventListener('DOMContentLoaded', () => {
  const reply = document.getElementById('reply');
  const choiceButtons = document.querySelectorAll('.choices [data-response]');

  // script.js juga dipakai di halaman pembuka, yang tidak memiliki tombol jawaban.
  if (!reply || choiceButtons.length === 0) return;

  const answers = {
    same: 'Aku juga suka :)',
    think: 'Aku pikir-pikir dulu.',
    thanks: 'Makasih udah jujur.'
  };

  choiceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const answer = answers[button.dataset.response];
      if (!answer) return;

      const phone = getWhatsAppNumber();
      reply.hidden = false;

      if (!phone) {
        reply.textContent = 'Nomor WhatsApp belum diatur. Buka script.js, lalu ganti GANTI_NOMOR_DI_SINI dengan nomor WhatsApp kamu, misalnya 081234567890 atau 6281234567890.';
        return;
      }

      const message = `Hai! Aku sudah baca pesanmu. Jawabanku: ${answer}`;
      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      reply.textContent = `Kamu memilih: “${answer}”. Mengalihkan ke WhatsApp…`;

      // Navigasi langsung menghindari masalah pemblokir pop-up pada browser.
      // Ketiga tombol memakai handler yang sama, tetapi isi pesannya berbeda.
      window.location.assign(whatsappUrl);
    });
  });
});
