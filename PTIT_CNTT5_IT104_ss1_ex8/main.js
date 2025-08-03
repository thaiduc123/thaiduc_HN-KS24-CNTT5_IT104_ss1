const insert = (arr1, arr2, position) => {
    if (position < 0 || position > arr1.length) {
        console.log("Vi tri khong hop le");
        return;
    }
    const result = [...arr1.slice(0, position), ...arr2, ...arr1.slice(position)];
    console.log("Mang sau khi chen : " + result);
};

insert([1, 3, 4, 8], [3, 5, 9], 12);
