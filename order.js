$(document).ready(function () {

  $('#name').focus();

  function notBlank(val) {
    return val.trim() !== "";
  }

  function validEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function validZip(val) {
    return /^\d{5}$/.test(val);
  }

  $('#name').blur(function () {
    $('#nameErr').text(notBlank($(this).val()) ? "" : "Name required");
  });

  $('#address').blur(function () {
    $('#addressErr').text(notBlank($(this).val()) ? "" : "Address required");
  });

  $('#city').blur(function () {
    $('#cityErr').text(notBlank($(this).val()) ? "" : "City required");
  });

  $('#zip').blur(function () {
    $('#zipErr').text(validZip($(this).val()) ? "" : "5 digit zip required");
  });

  $('#email').blur(function () {
    $('#emailErr').text(validEmail($(this).val()) ? "" : "Invalid email");
  });

  $('#email2').blur(function () {
    let match = $(this).val() === $('#email').val();
    $('#email2Err').text(match ? "" : "Emails must match");
  });

  $('#shipaddr').blur(function () {
    $('#shipaddrErr').text(notBlank($(this).val()) ? "" : "Required");
  });

  $('#shipcity').blur(function () {
    $('#shipcityErr').text(notBlank($(this).val()) ? "" : "Required");
  });

  $('#shipzip').blur(function () {
    $('#shipzipErr').text(validZip($(this).val()) ? "" : "Invalid zip");
  });

  $('#copy').change(function () {

    if ($(this).is(':checked')) {
      $('#shipaddr').val($('#address').val());
      $('#shipcity').val($('#city').val());
      $('#shipzip').val($('#zip').val());

      $('#shipstate').val($('#state').val());
    }

  });

  $('.qty').blur(function () {

    let orderTotal = 0;

    $('.qty').each(function () {

      let id = $(this).attr('id'); // 1, 2, 3
      let qty = parseInt($(this).val());

      if (isNaN(qty)) qty = 0;

      let price = parseFloat($('#price' + id).text());
      let total = qty * price;

      $('#total' + id).text(total.toFixed(2));

      orderTotal += total;
    });

    $('#subt').text(orderTotal.toFixed(2));

    let state = $('#shipstate').val();
    let tax = (state === "TX") ? orderTotal * 0.08 : 0;

    $('#tax').text(tax.toFixed(2));
    orderTotal += tax;

    let shipping = 10;

    if (state === "TX") shipping = 5;
    else if (state === "CA" || state === "NY") shipping = 20;

    $('#ship').text(shipping.toFixed(2));
    orderTotal += shipping;

    $('#gTotal').text(orderTotal.toFixed(2));
  });

  $('#order').submit(function () {

    let valid = true;

    if (!notBlank($('#name').val())) valid = false;
    if (!validEmail($('#email').val())) valid = false;
    if ($('#email').val() !== $('#email2').val()) valid = false;
    if (!notBlank($('#address').val())) valid = false;
    if (!notBlank($('#city').val())) valid = false;
    if (!validZip($('#zip').val())) valid = false;

    if (!valid) {
      alert("Please fix errors before submitting");
      return false;
    }

  });

});