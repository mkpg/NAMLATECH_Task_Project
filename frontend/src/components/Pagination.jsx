import {setPage,setLimit} from '../features/hotels/hotelSlice';
import {useSelector,useDispatch} from 'react-redux';

function Pagination() {
    const page = useSelector((state)=>state.hotels.page);
    const limit = useSelector((state)=>state.hotels.limit);
    const count = useSelector((state)=>state.hotels.count);
    const Dispatch = useDispatch();

    const totalpg = Math.ceil(count/limit);
    const pages = [];
    for(let i = 1;i<=totalpg;i++){
        pages.push(i);
    }
    return (<div>
        <div className='pagination'>
            <button onClick={()=>Dispatch(setPage(page-1))} disabled={page===1}>Previous</button>
            {pages.map((pg)=>(
                <button 
                key={pg}
                style={{        backgroundColor: page === pg ? "blue" : "white",
            color: page === pg ? "white" : "black",
            border: "1px solid gray",
            cursor: "pointer"
                    }} 
                
                onClick={()=>Dispatch(setPage(pg))}>
                    {pg}</button>))}
            <button onClick={()=>Dispatch(setPage(page+1))} disabled={page===totalpg}>Next</button>
        </div>
        <div className='limit'>
            <label htmlFor='limit'>Limit:</label>
            <select id='limit' value={limit} onChange={(e)=>{
                Dispatch(setLimit(Number(e.target.value)));
                Dispatch(setPage(1));
            }}>

                <option value="5" style={{fontSize: '50px'}}>5</option>
                <option value="10" style={{fontSize: '50px'}}>10</option>
                <option value="20" style={{fontSize: '50px'}}>20</option>
            </select>
        </div>
    </div>
    )

}
export default Pagination;