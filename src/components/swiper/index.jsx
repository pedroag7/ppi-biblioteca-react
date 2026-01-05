export function Swiper(props){
    return(
        <div class=" swiper mySwiper">
        <div class="swiper-wrapper">
          {/* <?php
          $sql = "SELECT * FROM obra WHERE category = 'Ficçao' ORDER BY title DESC LIMIT 18";
          $result = $strcon->query($sql);

          if ($result->num_rows > 0) {

            while ($obra_data = mysqli_fetch_assoc($result)) {
              $idObra = $obra_data['idObra'];
              $capa = $obra_data['cover'];

              echo "<div class=\"swiper-slide\"> <a href=\"./livro/index.php?id=$idObra\"><img src=\"ppi-biblioteca/$capa\" class=\"w-32 h-24 rounded-lg object-cover \"></a></div>";
            }
          }
          ?> */}
        </div>
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-pagination"></div>
      </div>
    )
}