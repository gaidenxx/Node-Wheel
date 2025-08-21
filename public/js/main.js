// Initialize Front-End
$.get("/wheel/params", function( data ) {
    storeConfig = data;
    console.log(JSON.stringify(storeConfig));
    // $('<sm> '+ storeConfig.name +' </sm>').appendTo('.store_title');
    $('.main_container').attr('data-attribute',storeConfig.name);
});