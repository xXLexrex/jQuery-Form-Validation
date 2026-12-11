
$(document).ready(function() {

    // 1. Place cursor in the name field
    $("#name").focus();


    // 2. Validate required fields
    function validateRequired(field, error, message) {

        if ($(field).val().trim() === "") {
            $(error).text(message);
            return false;
        }
        else {
            $(error).text("");
            return true;
        }

    }


    // 3. Validate email using regex
    function validateEmail() {

        let email = $("#email").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            $("#emailErr").text("Email is required.");
            return false;
        }
        else if (!emailPattern.test(email)) {
            $("#emailErr").text("Enter a valid email address.");
            return false;
        }
        else {
            $("#emailErr").text("");
            return true;
        }

    }


    // 4. Validate ZIP codes
    function validateZip(field, error) {

        let zip = $(field).val().trim();

        if (!/^\d{5}$/.test(zip)) {
            $(error).text("ZIP code must contain 5 digits.");
            return false;
        }
        else {
            $(error).text("");
            return true;
        }

    }


    // 5. Validate fields when user leaves them
    $("#name").blur(function() {
        validateRequired("#name", "#nameErr", "Name is required.");
    });

    $("#address").blur(function() {
        validateRequired("#address", "#addressErr", "Address is required.");
    });

    $("#city").blur(function() {
        validateRequired("#city", "#cityErr", "City is required.");
    });

    $("#email").blur(function() {
        validateEmail();
    });

    $("#zip").blur(function() {
        validateZip("#zip", "#zipErr");
    });

    $("#shipaddr").blur(function() {
        validateRequired("#shipaddr", "#shipaddrErr", "Shipping address is required.");
    });

    $("#shipcity").blur(function() {
        validateRequired("#shipcity", "#shipcityErr", "Shipping city is required.");
    });

    $("#shipzip").blur(function() {
        validateZip("#shipzip", "#shipzipErr");
    });

    // Confirm email
    $("#email2").blur(function() {

        if ($(this).val().trim() === "") {
            $("#email2Err").text("Please confirm your email.");
        }
        else if ($(this).val().trim() !== $("#email").val().trim()) {
            $("#email2Err").text("Email addresses do not match.");
        }
        else {
            $("#email2Err").text("");
        }

    });


    // 6. Copy billing address to shipping address
    $("#copy").change(function() {

        if ($(this).is(":checked")) {

            $("#shipaddr").val($("#address").val());
            $("#shipcity").val($("#city").val());
            $("#shipzip").val($("#zip").val());
            $("#shipstate").val($("#state").val());

            validateRequired("#shipaddr", "#shipaddrErr", "Shipping address is required.");
            validateRequired("#shipcity", "#shipcityErr", "Shipping city is required.");
            validateZip("#shipzip", "#shipzipErr");

            calculateOrder();

        }

    });


    // 7. Calculate order subtotal, tax, shipping, and grand total
    function calculateOrder() {

        let ordertotal = 0;

        $(".qty").each(function() {

            let quantity = Number($(this).val());

            if (!Number.isFinite(quantity) || quantity < 0) {
                quantity = 0;
                $(this).val(0);
            }

            let index = $(this).attr("id");

            let price = parseFloat($("#price" + index).text());

            let total = price * quantity;

            $("#total" + index).text(total.toFixed(2));

            ordertotal += total;

        });


        // Display subtotal
        $("#subt").text(ordertotal.toFixed(2));


        // 8. Calculate tax based on shipping state
        let state = $("#shipstate").val();

        let tax = 0;

        if (state === "TX") {
            tax = ordertotal * 0.08;
        }

        $("#tax").text(tax.toFixed(2));

        ordertotal += tax;


        // 9. Calculate shipping
        let shipping = 10;

        if (state === "TX") {
            shipping = 5;
        }
        else if (state === "CA" || state === "NY") {
            shipping = 20;
        }

        $("#ship").text(shipping.toFixed(2));

        ordertotal += shipping;


        // 10. Display grand total
        $("#gTotal").text(ordertotal.toFixed(2));

    }


    // Calculate whenever user leaves a quantity field
    $(".qty").blur(function() {
        calculateOrder();
    });


    // Recalculate when shipping state changes
    $("#shipstate").change(function() {
        calculateOrder();
    });


    // 11. Validate all fields when submitting
    function validateForm() {

        let valid = true;

        if (!validateRequired("#name", "#nameErr", "Name is required.")) {
            valid = false;
        }

        if (!validateRequired("#address", "#addressErr", "Address is required.")) {
            valid = false;
        }

        if (!validateRequired("#city", "#cityErr", "City is required.")) {
            valid = false;
        }

        if (!validateEmail()) {
            valid = false;
        }

        if (!validateZip("#zip", "#zipErr")) {
            valid = false;
        }

        if (!validateRequired("#shipaddr", "#shipaddrErr", "Shipping address is required.")) {
            valid = false;
        }

        if (!validateRequired("#shipcity", "#shipcityErr", "Shipping city is required.")) {
            valid = false;
        }

        if (!validateZip("#shipzip", "#shipzipErr")) {
            valid = false;
        }

        if ($("#email2").val().trim() === "") {
            $("#email2Err").text("Please confirm your email.");
            valid = false;
        }
        else if ($("#email2").val().trim() !== $("#email").val().trim()) {
            $("#email2Err").text("Email addresses do not match.");
            valid = false;
        }
        else {
            $("#email2Err").text("");
        }

        return valid;

    }


    // Prevent form submission if information is invalid
    $("#order").submit(function(event) {

        if (!validateForm()) {
            event.preventDefault();
        }

    });

});
