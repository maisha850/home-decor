const getData=()=>{
    const storedDataStr=localStorage.getItem('wishList')
    if(storedDataStr){
        const storedData=JSON.parse(storedDataStr)
        return storedData
    }
    else{
        return []
    }
}

const addData=(id)=>{
    const storedProductData=getData()
    if(storedProductData.includes(id)){
        alert('Data already exists')
    }
    else{
        storedProductData.push(id)
        const data=JSON.stringify(storedProductData)
        localStorage.setItem("wishList", data)
    }

}

export {addData, getData}