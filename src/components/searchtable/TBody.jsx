export function TBodySearch() {
  return (
    <tbody>
      {/* <?php
                            while ($result = mysqli_fetch_assoc($sql_search)) {
                                echo ('<tr class="bg-white border-b  ">' .
                                    '<th scope="row" class="py-4 px-6 font-medium text-gray-900 whitespace-nowrap flex ">' .
                                    '<span class="my-auto"> ' . $result['title'] . '</span>' . '<img src="' . $result['cover'] . '" class=" ml-2 w-20 ">' .
                                    '</th>' .
                                    '<td class="py-4 px-6">' .
                                    $result['idCollection'] .
                                    '</td>' .
                                    '.<td class="py-4 px-6">'
                                    . $result['publishCompany'] .
                                    '</td>'
                                    . '<td class="py-4 px-6">'
                                    . $result['author']
                                    . '</td>' .
                                    '<td class="py-4 px-6">'
                                    . $result['publishCompany']
                                    . '</td>' .
                                    '<td class="py-4 px-6">'
                                    . $result['disponibility']
                                    . '</td>'.
                                     
                                    '</tr>"');
                            }
                            ?> */}
    </tbody>
  );
}
