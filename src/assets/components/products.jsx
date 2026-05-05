import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';

let products = ({ product }) => {

  return (
    <>
      <div className="products">
        <h1 style={{ textAlign: 'center', marginTop: '20px' }}>products</h1>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', padding: '20px' }}>
          
          {product && product.length > 0 ? (
            product.map((item, index) => {
              // State har card ke liye alag
              const [liked, setLiked] = React.useState(false);
              
              return (
                <div key={index} style={{ width: '300px' }}>
                  <Card>
                    <CardHeader
                      avatar={
                        <Avatar sx={{ bgcolor: red[500] }}>
                          {item.title ? item.title.charAt(0) : 'P'}
                        </Avatar>
                      }
                      action={
                        <IconButton>
                          <MoreVertIcon />
                        </IconButton>
                      }
                      title={item.title ? item.title.substring(0, 25) : 'Product'}
                      subheader={"$" + item.price}
                    />
                    <CardMedia
                      component="img"
                      height="180"
                      image={item.image}
                      alt="product"
                      style={{ objectFit: 'contain', padding: '10px' }}
                    />
                    <CardContent>
                      <Typography>
                        {item.description ? item.description.substring(0, 80) : 'No description'}...
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <IconButton onClick={() => setLiked(!liked)}>
                        <FavoriteIcon color={liked ? 'error' : 'disabled'} />
                      </IconButton>
                      <IconButton>
                        <ShareIcon />
                      </IconButton>
                    </CardActions>
                  </Card>
                </div>
              );
            })
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </>
  );
};

export default products