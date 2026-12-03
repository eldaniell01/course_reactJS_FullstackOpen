const dummy = (blogs) => { 
    const result = Array.isArray(blogs)
    if(result){
        return 1
    }
    return false
}

const totalLikes = (blogs) =>{
    const total = blogs.reduce((su, item)=> su+item.likes,0)
    console.log('este es el total', total)
    return total
}

const favoriteBlog = (blogs)=>{
    const sumLikes = blogs.reduce((acc, item)=>{
        acc[item._id] = (acc[item._id]||0)+item.likes
        return acc
    },{})
    console.log('este es el total de likes sssss', sumLikes)
    const [ganador, valor] = Object.entries(sumLikes).reduce((max, actual) => (actual[1]>max[1]? actual:max))
    const result = {[ganador]: valor}
    console.log('este es el resultado', result)
    return result
}

const mostBlogs =(blogs) =>{
    const sumblogs = blogs.reduce((acc, item)=>{
        acc[item.author] = (acc[item.author]||0)+item.blogs
        return acc
    },{})
    console.log('este es el total de likes sssss', sumblogs)
    const [ganador, valor] = Object.entries(sumblogs).reduce((max, actual) => (actual[1]>max[1]? actual:max))
    const result = {[ganador]: valor}
    console.log('este es el resultado', result)
    return result
}

module.exports ={
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs
}