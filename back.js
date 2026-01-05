// const getUser = (req, res) => {
//     try {
//         res.status(200).json({
//             sucess: true,
//             users: ['ali', 'ahmad']
//         })
//     }
//     catch (error) {
//         res.status(500).json({
//             sucess: false,
//             message: 'server error'
//         })
//     }
// }


const gerUser = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            users: ['jamal', 'noor']
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'server error'
        })
    }
}