$(document).ready(function () {
    // Get the modal Label and save button for update during edit and add
    const modal = $('#modal');
    const modalLabel = $('#modalLabel');
    const saveBtn = $('#save_btn');
    let validator;
    load_book_data();
    const initValidation = () => {
        const v = new JustValidate('#addBookForm');

        v.addField('#title', [{ rule: 'required', errorMessage: 'Title is required', }]);
        v.addField('#author', [{ rule: 'required', errorMessage: 'Author is required', }]);
        v.addField('#price', [
            { rule: 'required', errorMessage: 'Price is required', },
            { rule: 'minNumber', value: 0.01, errorMessage: 'Price must be greater than 0', }
        ]);
        v.addField('#rating', [
            { rule: 'required', errorMessage: 'Rating is required', },
            { rule: 'minNumber', value: 0, errorMessage: 'Rating must be greater than 0', },
            { rule: 'maxNumber', value: 5, errorMessage: 'Rating must be less than 5', }
        ]);
        v.addField('#publishedDate', [{ rule: 'required', errorMessage: 'Published Date is required', }]);

        v.onSuccess((event) => {
            event.preventDefault();
            const mode = $('#save_btn').data('mode');

            const form_data = {
                title: $('#title').val().trim(),
                author: $('#author').val().trim(),
                price: $('#price').val(),
                rating: parseFloat($('#rating').val()),
                published_date: $('#publishedDate').val(),
                in_stock: $('input[name="stockStatus"]:checked').val() === 'true',
                last_updated: new Date().toISOString()
            };

            if (mode === 'add') {
                submit_form(form_data);
                $(`#modal`).modal('hide');
                load_book_data();
            }
            if (mode === 'edit') {
                const id = $('#save_btn').data('id');
                edit_data(id, form_data);
                $(`#modal`).modal('hide');
                load_book_data();
            }
        });

        return v;
    };


    $('#add_btn').on('click', function () {
        /**
         * Add the flags to data-mode to decide whether to invoke create api or update api
         * Modify the modal and save button's text
         */
        if (validator) validator.destroy();
        validator = initValidation();
        modalLabel.text('Add Book');
        saveBtn.text('Save');
        saveBtn.data('mode', 'add');  // flag to invoke add api
        // Clear form
        $('#addBookForm')[0].reset();
        modal.modal('show');
    });

    $('tbody').on('click', '#edit_btn', function () {
        // When the user clicks on edit button get the row and corresponding id for update api
        const row = $(this).closest('tr');
        const id = row.data('id');

        if (validator) validator.destroy();
        validator = initValidation();
        modalLabel.text('Edit Book');
        saveBtn.text('Update');
        saveBtn.data('mode', 'edit');
        saveBtn.data('id', id);

        // Populate the fields from the row.
        $('#title').val(row.find('td').eq(1).text());
        $('#author').val(row.find('td').eq(2).text());
        $('#price').val(row.find('td').eq(3).text());
        $('#rating').val(row.find('td').eq(4).text());
        const status_text = row.find('td').eq(5).text();
        if (status_text === "In Stock") {
            $(`#inStockRadio`).prop('checked', true);
        }
        else {
            $(`#outOfStockRadio`).prop('checked', true);
        }
        const date_str = row.find('td').eq(6).text();
        $('#publishedDate').val(date_str);

        modal.modal('show');
    });

    // Implemeting the refresh functionality    
    $('#refresh_btn').on("click", function (event) {
        event.preventDefault();
        load_book_data();
        Toast.fire({
            icon: 'success',
            title: 'Data refreshed'
        });
    });

    // The delete function 
    $(`tbody`).on('click', '#delete_btn', function () {
        const row = $(this).closest('tr');
        const id = row.data('id');

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            customClass: {
                confirmButton: "btn btn-danger",
                cancelButton: "btn btn-primary"
            },
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
            reverseButtons: true,
            theme: 'bootstrap-5-light'
        }).then((result) => {
            if (result.isConfirmed) {
                delete_book(id);
                load_book_data();
            }
        });
    });

    // The hybrid save and edit function
    /*
    $(`#save_btn`).on("click",function(event){
        event.preventDefault();
        const mode = $(this).data('mode');
 
        const form_data = {
            title: $('#title').val().trim(),
            author: $('#author').val().trim(),
            price: $('#price').val(),
            rating: parseFloat($('#rating').val()),
            published_date: $('#publishedDate').val(),
            in_stock: $('input[name="stockStatus"]:checked').val() === 'true',
            last_updated: new Date().toISOString()
        };
        // Basic validation
        if (!form_data.title || !form_data.author || !form_data.price || 
            !form_data.rating || !form_data.published_date) {
            Swal.fire({
                title: "Missing Info",
                text: "Please fill all the values!",
                icon: "info",
            });
            return;
        }
        // Routing according to the mode
        if(mode === 'add')
        {
            submit_form(form_data);
            $(`#modal`).modal('hide');
            setTimeout(load_book_data,500);
        }
        if(mode === 'edit')
        {
            const id = $(this).data('id');
            edit_data(id,form_data);
            $(`#modal`).modal('hide');
            setTimeout(load_book_data,500);
        }
    });
    
    validator.onSuccess((event) => {
        event.preventDefault();
        const mode = $('#save_btn').data('mode');

        const form_data = {
            title: $('#title').val().trim(),
            author: $('#author').val().trim(),
            price: $('#price').val(),
            rating: parseFloat($('#rating').val()),
            published_date: $('#publishedDate').val(),
            in_stock: $('input[name="stockStatus"]:checked').val() === 'true',
            last_updated: new Date().toISOString()
        };
        // Routing according to the mode
        if (mode === 'add') {
            submit_form(form_data);
            $(`#modal`).modal('hide');
            load_book_data();
        }
        if (mode === 'edit') {
            const id = $('#save_btn').data('id');
            edit_data(id, form_data);
            $(`#modal`).modal('hide');
            load_book_data();
        }
    });
    */
});

// The constants Edit and Delete button
const edit_button_html = `<button type="button" class="d-inline btn btn-success btn-sm me-1" id="edit_btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
</svg>&nbsp;Edit</button>`;
const delete_button_html = `<button type="button" class="d-inline btn btn-danger btn-sm" id="delete_btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
</svg>&nbsp;Delete</button>`;

// Swal2 for notification
const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',             // you can change position
    showConfirmButton: false,
    timer: 2000,                      // duration in ms
    timerProgressBar: true,
    didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
});

const error_toast = () => Toast.fire({
    icon: 'error',
    title: 'Error!',
    text: 'An error occurred while processing the request!',
});

// get all books data  
function load_book_data() {
    /** 
     * Use ajax to fetch the data from the all api.
     * If successfull empty the tbody to remove the default no data row
     * then iterate through the array while appending the rows to the 
     * tbody and adding id to the tr
     */
    $.ajax({
        url: "/apps/books/",
        method: "GET",
        data: "application/json",
        success: function (response) {
            const tbody = $("tbody");
            tbody.empty();
            if (response && response.data.length > 0) {
                response.data.forEach(function (item, index) {
                    const table_row = $(`
  <tr data-id="${item.id}">
    <td>${index + 1 || ""}</td>
    <td>${item.title || ""}</td>
    <td>${item.author || ""}</td>
    <td>${item.price || ""}</td>
    <td>${item.rating || ""}</td>
    <td>
      ${item.in_stock
                            ? '<span class="badge bg-success">In Stock</span>'
                            : '<span class="badge bg-danger">Out of Stock</span>'
                        }
    </td>
    <td>${item.published_date || ""}</td>
    <td>${item.last_updated
                            ? new Date(item.last_updated).toISOString().split("T")[0]
                            : "N/A"
                        }</td>
    <td>${edit_button_html + delete_button_html}</td>
  </tr>
`);
                    tbody.append(table_row);
                });
            } else {
                // Show "No Data Available" message
                tbody.append(
                    $("<tr>").append(
                        $("<td>")
                            .addClass("table-secondary")
                            .attr("colspan", "9")
                            .text("No Data Available")
                    )
                );
            }
        },
        error: function (xhr, status, error) {
            Toast.fire({
                icon: 'error',
                title: 'Error!',
                text: 'An error occurred while fetching the data!',
            });
            const tbody = $('tbody');
            tbody.empty();
            tbody.append(
                $('<tr>').append(
                    $('<td>')
                        .addClass('table-secondary')
                        .attr('colspan', '9')
                        .text('No Data Available')
                )
            );
        }
    });
}

// Submit the new book to the create api 
function submit_form(form_data) {
    $.ajax({
        url: '/apps/create/',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(form_data),
        success: function (response) {
            $('#modal').modal('hide');
            $('#addBookForm')[0].reset();
            Toast.fire({
                title: 'Success!',
                text: response.message,
                icon: 'success'
            });
        },
        error: function (xhr, status, error) {
            error_toast();
        }
    });
}

// function to delete the book
function delete_book(id) {
    $.ajax({
        url: `/apps/delete/${id}`,
        method: 'DELETE',
        contentType: "application/json",
        success: function (response) {
            Toast.fire({
                title: 'Success!',
                text: response.message,
                icon: 'success'
            });
        },
        error: function () {
            error_toast();
        }
    });
}

// function to edit the data
function edit_data(id, form_data) {
    $.ajax({
        url: `/apps/update/${id}`,
        method: 'PATCH',
        contentType: "application/json",
        data: JSON.stringify(form_data),
        success: function (response) {
            Toast.fire({
                title: 'Success!',
                text: response.message,
                icon: 'success'
            });
        },
        error: function () {
            error_toast();
        }
    });
}